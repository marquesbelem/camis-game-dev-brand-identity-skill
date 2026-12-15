#!/usr/bin/env python3
"""Helper script for Camis GameDev Brand & Gamification skill (/cami-init, /cami-gamification, /cami-update & /cami-update-topbar).

Pure Python 3 standard library. Performs strictly local Git & filesystem inspection
to minimize LLM token usage during project initialization and incremental updates.
"""

from __future__ import annotations

import argparse
import datetime
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

PRE_MODULARIZATION_COMMIT = "da390827b17bf2a47a4cdb10aabf0b55d90bd870"
SKILL_DIR = Path(__file__).resolve().parent.parent
MANIFEST_REL_PATH = Path(".agents") / "cami-brand.json"

MODULE_SPECS: list[tuple[str, str]] = [
    ("references/visual-core.md", "always"),
    ("references/i18n.md", "always"),
    ("references/xp-tiers.md", "xpTiers"),
    ("references/color-palettes.md", "xpTiers"),
    ("references/gamification.md", "xpTiers"),
    ("references/mobile-touch-animations.md", "mobileTouch"),
    ("references/motion-and-fx.md", "motionFx"),
    ("references/checklist.md", "always"),
    ("references/pix.md", "pixSupport"),
    ("references/ethical-monetization.md", "monetization"),
    ("references/sfx.md", "sfx"),
    ("references/loop-boss-combo.md", "gameplayModules.bossCombo"),
    ("references/loop-daily-cards.md", "gameplayModules.dailyGoalCards"),
    ("references/loop-mascot-campfire.md", "gameplayModules.mascotCampfire"),
    ("references/loop-io-horde.md", "gameplayModules.ioHorde"),
]

ONBOARDING_KEY_RE = re.compile(r"<!--\s*@onboarding-key:\s*([A-Za-z0-9_.]+)")
SUBPROJECT_RE = re.compile(r"^-Subproject commit ([0-9a-f]{40})", re.MULTILINE)


def run_git(repo_dir: Path, *args: str) -> tuple[int, str, str]:
    """Run a local git command and return (returncode, stdout, stderr)."""
    proc = subprocess.run(
        ["git", "-C", str(repo_dir), *args],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=False,
    )
    return proc.returncode, proc.stdout.strip(), proc.stderr.strip()


def get_current_skill_commit() -> str | None:
    rc, out, _ = run_git(SKILL_DIR, "rev-parse", "HEAD")
    return out if rc == 0 and out else None


def get_split_commit() -> str | None:
    rc, out, _ = run_git(
        SKILL_DIR, "log", "--reverse", "--format=%H", "--", "references/visual-core.md"
    )
    if rc == 0 and out:
        return out.splitlines()[0].strip()
    return None


def is_ancestor(ancestor: str, descendant: str) -> bool:
    rc, _, _ = run_git(SKILL_DIR, "merge-base", "--is-ancestor", ancestor, descendant)
    return rc == 0


def commit_exists(sha: str) -> bool:
    rc, _, _ = run_git(SKILL_DIR, "cat-file", "-e", f"{sha}^{{commit}}")
    return rc == 0


def utc_now_iso() -> str:
    return (
        datetime.datetime.now(datetime.timezone.utc)
        .replace(microsecond=0)
        .isoformat()
        .replace("+00:00", "Z")
    )


def get_nested_key(data: dict[str, Any], dotted_key: str) -> tuple[bool, Any]:
    cur: Any = data
    for part in dotted_key.split("."):
        if not isinstance(cur, dict) or part not in cur:
            return False, None
        cur = cur[part]
    return True, cur


def set_nested_key(data: dict[str, Any], dotted_key: str, value: Any) -> None:
    parts = dotted_key.split(".")
    cur = data
    for part in parts[:-1]:
        nxt = cur.get(part)
        if not isinstance(nxt, dict):
            nxt = {}
            cur[part] = nxt
        cur = nxt
    cur[parts[-1]] = value


def is_module_active(rule: str, decisions: dict[str, Any]) -> bool:
    if rule == "always":
        return True
    if rule == "xpTiers":
        if decisions.get("avatarCardFormat") == "none" and decisions.get("tierVisualScope") in (
            None,
            "none",
            "avatar-only",
        ):
            gm = decisions.get("gameplayModules")
            has_gameplay = isinstance(gm, dict) and any(v is True for v in gm.values())
            return has_gameplay
        return True
    if rule == "pixSupport":
        return decisions.get("pixSupport") is True
    if rule == "mobileTouch":
        return decisions.get("mobileTouch", True) is not False
    if rule == "motionFx":
        return (
            decisions.get("mobileTouch", True) is not False
            and decisions.get("motionProfile") not in ("none", False)
        )
    if rule == "monetization":
        return decisions.get("pixSupport") is True or decisions.get("bookShelves") is True
    if rule == "sfx":
        return decisions.get("sfx") not in (None, "none", "", False)
    if rule.startswith("gameplayModules."):
        found, val = get_nested_key(decisions, rule)
        return found and val is True
    return True


def evaluate_modules(decisions: dict[str, Any]) -> tuple[list[str], list[str]]:
    active: list[str] = []
    inactive: list[str] = []
    for path, rule in MODULE_SPECS:
        if is_module_active(rule, decisions):
            active.append(path)
        else:
            inactive.append(path)
    return active, inactive


def extract_onboarding_keys() -> list[str]:
    onboarding_file = SKILL_DIR / "references" / "onboarding.md"
    if not onboarding_file.exists():
        return []
    text = onboarding_file.read_text(encoding="utf-8", errors="replace")
    return ONBOARDING_KEY_RE.findall(text)


def compute_new_onboarding_keys(decisions: dict[str, Any]) -> list[str]:
    canonical = extract_onboarding_keys()
    missing: list[str] = []
    for key in canonical:
        found, _ = get_nested_key(decisions, key)
        if not found:
            missing.append(key)
    return missing


def detect_stack(project_root: Path) -> str:
    if (project_root / "pubspec.yaml").exists():
        return "flutter"
    if (project_root / "project.godot").exists():
        return "godot"
    if (project_root / "ProjectSettings" / "ProjectVersion.txt").exists():
        return "unity"

    pkg_file = project_root / "package.json"
    if pkg_file.exists():
        try:
            pkg = json.loads(pkg_file.read_text(encoding="utf-8", errors="replace"))
        except json.JSONDecodeError:
            pkg = {}
        deps = {
            **pkg.get("dependencies", {}),
            **pkg.get("devDependencies", {}),
        }
        parts: list[str] = []
        if "next" in deps:
            parts.append("nextjs")
        elif "react-native" in deps:
            parts.append("react-native")
        elif "react" in deps:
            parts.append("react")
        elif "nuxt" in deps:
            parts.append("nuxt")
        elif "vue" in deps:
            parts.append("vue")
        elif "svelte" in deps:
            parts.append("svelte")
        elif "@angular/core" in deps:
            parts.append("angular")
        else:
            parts.append("node-js")

        if "tailwindcss" in deps:
            parts.append("tailwind")
        return "-".join(parts)

    if (project_root / "pyproject.toml").exists() or (project_root / "requirements.txt").exists():
        return "python"
    if (project_root / "Cargo.toml").exists():
        return "rust"
    if (project_root / "index.html").exists():
        return "html-css-js"
    return "unknown"


def detect_previous_submodule_commit(project_root: Path) -> str | None:
    rc, _, _ = run_git(project_root, "rev-parse", "--is-inside-work-tree")
    if rc != 0:
        return None

    candidate_paths = [
        ".agents/plugins/cami-brand-identity",
        ".agent/skills/cami-brand-identity",
    ]
    for sub_path in candidate_paths:
        # 1. Check staged/unstaged diff in parent repo
        for diff_args in (["diff", "--cached", "--", sub_path], ["diff", "--", sub_path]):
            rc_d, out_d, _ = run_git(project_root, *diff_args)
            if rc_d == 0 and out_d:
                m = SUBPROJECT_RE.search(out_d)
                if m:
                    return m.group(1)

        # 2. Check recent parent commits that touched the submodule pointer
        rc_l, out_l, _ = run_git(project_root, "log", "-p", "-n", "3", "--", sub_path)
        if rc_l == 0 and out_l:
            m = SUBPROJECT_RE.search(out_l)
            if m:
                return m.group(1)
    return None


def compute_relative_skill_path(project_root: Path) -> str:
    try:
        rel = os.path.relpath(SKILL_DIR, project_root)
        return rel.replace("\\", "/")
    except ValueError:
        return str(SKILL_DIR).replace("\\", "/")


def load_manifest(project_root: Path) -> dict[str, Any] | None:
    manifest_path = project_root / MANIFEST_REL_PATH
    if not manifest_path.exists():
        return None
    return json.loads(manifest_path.read_text(encoding="utf-8", errors="replace"))


def write_manifest(project_root: Path, data: dict[str, Any]) -> Path:
    manifest_path = project_root / MANIFEST_REL_PATH
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(
        json.dumps(data, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    return manifest_path


def filter_changed_assets(changed_files: list[str], decisions: dict[str, Any]) -> list[str]:
    sfx_kit = decisions.get("sfx")
    relevant: list[str] = []
    for path in changed_files:
        if not path.startswith("assets/"):
            continue
        if path.startswith("assets/SFX/"):
            if sfx_kit in ("retro", "suave") and path.startswith(f"assets/SFX/{sfx_kit}/"):
                relevant.append(path)
            continue
        if (
            path.startswith("assets/SÍMBOLOS/")
            or path.startswith("assets/LOGOTIPO/")
            or path.startswith("assets/FONT/")
            or path == "assets/logo.svg"
        ):
            relevant.append(path)
    return relevant


def get_git_diff_u2(base_commit: str, target_commit: str, rel_file: str) -> str:
    rc, out, _ = run_git(
        SKILL_DIR, "diff", "-U2", f"{base_commit}..{target_commit}", "--", rel_file
    )
    return out if rc == 0 else ""


def get_working_tree_diff_u2(base_commit: str, rel_file: str) -> str:
    rc, out, _ = run_git(SKILL_DIR, "diff", "-U2", base_commit, "--", rel_file)
    return out if rc == 0 else ""


def get_working_tree_diff_hash() -> str:
    rc, out, _ = run_git(SKILL_DIR, "diff", "HEAD", "--", "references/", "assets/")
    if rc != 0 or not out:
        return ""
    return hashlib.sha256(out.encode("utf-8", errors="replace")).hexdigest()[:16]


def get_changed_files(base_commit: str, target_commit: str) -> list[str]:
    rc, out, _ = run_git(
        SKILL_DIR, "diff", "--name-only", f"{base_commit}..{target_commit}"
    )
    if rc != 0 or not out:
        return []
    return [line.strip() for line in out.splitlines() if line.strip()]


def get_working_tree_changed_files() -> list[str]:
    rc, out, _ = run_git(SKILL_DIR, "diff", "--name-only", "HEAD")
    if rc != 0 or not out:
        return []
    return [line.strip() for line in out.splitlines() if line.strip()]


UI_SCAN_EXTENSIONS = {".tsx", ".jsx", ".vue", ".svelte", ".html"}
UI_IGNORE_DIRS = {
    "node_modules",
    ".next",
    ".git",
    ".agent",
    ".agents",
    "dist",
    "build",
    "out",
}
UI_NON_CARD_STEMS = {
    "themetoggle",
    "soundtoggle",
    "languageswitcher",
    "applogo",
    "mascotsvg",
    "themeprovider",
    "i18nprovider",
    "progressionprovider",
    "visualprogressionlayer",
    "header",
    "layout",
    "page",
    "apple-icon",
}
CARD_APPEARANCE_RE = re.compile(
    r"(?:rounded-(?:2xl|3xl)[^\"'\n>]*(?:border|shadow|bg-white|bg-slate-)|(?:border|shadow|bg-white|bg-slate-)[^\"'\n>]*rounded-(?:2xl|3xl))",
    re.MULTILINE,
)
SURFACE_CLASS_RE = re.compile(r"\b(?:camis-surface-card|camis-hero-card|card)\b")
SUBCARD_CLASS_RE = re.compile(r"\b(?:camis-subcard|subcard)\b")


def audit_project_cards(
    project_root: Path,
    decisions: dict[str, Any],
    mapped_files: dict[str, Any],
) -> dict[str, Any]:
    scope = decisions.get("tierVisualScope", "global-progressive-t0")
    if scope == "avatar-only":
        return {
            "enabled": False,
            "tierVisualScope": scope,
            "missingCssFeatures": [],
            "cardsMissingSurfaceClass": [],
            "unmappedCardFiles": [],
            "needsCardVisualSync": False,
        }

    missing_css: list[str] = []
    tokens_rel = mapped_files.get("tokens")
    tokens_path = (project_root / tokens_rel) if isinstance(tokens_rel, str) else None
    if not tokens_path or not tokens_path.exists():
        missing_css.append("tokens-file-missing")
    else:
        css_text = tokens_path.read_text(encoding="utf-8", errors="replace")
        has_surface = ".camis-surface-card" in css_text or ".card" in css_text
        has_subcard = ".camis-subcard" in css_text or ".subcard" in css_text
        has_foil = ".tier-foil-title" in css_text
        has_border_box = "border-box" in css_text
        has_spotlight = "--spot-x" in css_text or "--mx" in css_text
        if not has_surface:
            missing_css.append("surface-card-rules")
        if not has_subcard:
            missing_css.append("subcard-rules")
        if not has_foil:
            missing_css.append("tier-foil-title")
        if not has_border_box:
            missing_css.append("tricolor-border-box")
        if not has_spotlight:
            missing_css.append("cursor-spotlight")
        if scope == "global-progressive-t0" and 'data-fx-scope="global-t0"' not in css_text:
            missing_css.append("global-t0-scope-rules")
        if scope == "global-milestones-t2-t4" and 'data-fx-scope="global-milestone"' not in css_text:
            missing_css.append("global-milestone-scope-rules")

    mapped_paths = {
        str(v).replace("\\", "/")
        for v in mapped_files.values()
        if isinstance(v, str) and v.strip()
    }
    cards_missing_surface: list[str] = []
    unmapped_card_files: list[str] = []

    scan_roots = [
        p
        for p in (
            project_root / "src",
            project_root / "app",
            project_root / "components",
            project_root / "pages",
        )
        if p.exists() and p.is_dir()
    ]
    if not scan_roots:
        scan_roots = [project_root]

    seen_files: set[Path] = set()
    for root in scan_roots:
        for dirpath, dirnames, filenames in os.walk(root):
            dirnames[:] = [d for d in dirnames if d not in UI_IGNORE_DIRS]
            for fname in filenames:
                fpath = Path(dirpath) / fname
                if fpath in seen_files or fpath.suffix.lower() not in UI_SCAN_EXTENSIONS:
                    continue
                seen_files.add(fpath)
                if fpath.stem.lower() in UI_NON_CARD_STEMS:
                    continue
                rel = fpath.relative_to(project_root).as_posix()
                text = fpath.read_text(encoding="utf-8", errors="replace")
                uses_camis_card = bool(SURFACE_CLASS_RE.search(text) or SUBCARD_CLASS_RE.search(text))
                if uses_camis_card:
                    if rel not in mapped_paths:
                        unmapped_card_files.append(rel)
                elif CARD_APPEARANCE_RE.search(text):
                    cards_missing_surface.append(rel)

    cards_missing_surface.sort()
    unmapped_card_files.sort()
    needs_sync = bool(missing_css or cards_missing_surface or unmapped_card_files)
    return {
        "enabled": True,
        "tierVisualScope": scope,
        "missingCssFeatures": missing_css,
        "cardsMissingSurfaceClass": cards_missing_surface,
        "unmappedCardFiles": unmapped_card_files,
        "needsCardVisualSync": needs_sync,
    }


def cmd_inspect(args: argparse.Namespace) -> int:
    project_root = Path(args.project_root).resolve()
    manifest = load_manifest(project_root)
    card_audit = (
        audit_project_cards(
            project_root,
            manifest.get("decisions", {}),
            manifest.get("mappedFiles", {}),
        )
        if manifest is not None
        else None
    )
    payload: dict[str, Any] = {
        "skillDir": str(SKILL_DIR),
        "skillPathRelative": compute_relative_skill_path(project_root),
        "currentSkillCommit": get_current_skill_commit(),
        "skillDirtyHash": get_working_tree_diff_hash() or None,
        "manifestExists": manifest is not None,
        "manifestPath": MANIFEST_REL_PATH.as_posix(),
        "manifest": manifest,
        "detectedStack": detect_stack(project_root),
        "detectedPreviousCommit": None if manifest else detect_previous_submodule_commit(project_root),
        "cardVisualAudit": card_audit,
    }
    print(json.dumps(payload, indent=2, ensure_ascii=False))
    return 0


def cmd_list_active_refs(args: argparse.Namespace) -> int:
    if args.decisions_json:
        decisions = json.loads(args.decisions_json)
    elif args.project_root:
        manifest = load_manifest(Path(args.project_root).resolve())
        if not manifest:
            print(json.dumps({"error": "Manifest not found."}, ensure_ascii=False))
            return 1
        decisions = manifest.get("decisions", {})
    else:
        print(json.dumps({"error": "Provide --project-root or --decisions-json."}))
        return 1

    active, inactive = evaluate_modules(decisions)
    print(
        json.dumps(
            {
                "activeReferences": active,
                "skippedInactiveModules": inactive,
            },
            indent=2,
            ensure_ascii=False,
        )
    )
    return 0


def cmd_plan_update(args: argparse.Namespace) -> int:
    project_root = Path(args.project_root).resolve()
    current_commit = get_current_skill_commit()
    manifest = load_manifest(project_root)

    if manifest is None:
        payload = {
            "status": "MISSING_MANIFEST",
            "manifestPath": MANIFEST_REL_PATH.as_posix(),
            "currentSkillCommit": current_commit,
            "detectedPreviousCommit": detect_previous_submodule_commit(project_root),
            "detectedStack": detect_stack(project_root),
            "canonicalOnboardingKeys": extract_onboarding_keys(),
        }
        print(json.dumps(payload, indent=2, ensure_ascii=False))
        return 0

    prev_commit = manifest.get("appliedCommit")
    prev_dirty_hash = manifest.get("appliedDirtyHash") or ""
    dirty_hash = get_working_tree_diff_hash()
    decisions = manifest.get("decisions", {})
    mapped_files = manifest.get("mappedFiles", {})
    active_refs, inactive_refs = evaluate_modules(decisions)
    card_audit = audit_project_cards(project_root, decisions, mapped_files)

    if current_commit and prev_commit == current_commit and prev_dirty_hash == dirty_hash:
        if card_audit["needsCardVisualSync"]:
            print(
                json.dumps(
                    {
                        "status": "NEEDS_UPDATE",
                        "reason": "CARD_VISUAL_SYNC_NEEDED",
                        "previousCommit": prev_commit,
                        "currentSkillCommit": current_commit,
                        "decisions": decisions,
                        "mappedFiles": mapped_files,
                        "newOnboardingKeys": compute_new_onboarding_keys(decisions),
                        "activeDiffs": {},
                        "changedAssets": [],
                        "cardVisualAudit": card_audit,
                        "skippedInactiveModules": inactive_refs,
                    },
                    indent=2,
                    ensure_ascii=False,
                )
            )
            return 0
        print(
            json.dumps(
                {
                    "status": "UP_TO_DATE",
                    "previousCommit": prev_commit,
                    "currentSkillCommit": current_commit,
                    "cardVisualAudit": card_audit,
                },
                indent=2,
                ensure_ascii=False,
            )
        )
        return 0

    if not current_commit or not prev_commit or not commit_exists(prev_commit):
        print(
            json.dumps(
                {
                    "status": "NEEDS_UPDATE",
                    "reason": "PREVIOUS_COMMIT_UNAVAILABLE_IN_LOCAL_GIT",
                    "previousCommit": prev_commit,
                    "currentSkillCommit": current_commit,
                    "decisions": decisions,
                    "mappedFiles": mapped_files,
                    "newOnboardingKeys": compute_new_onboarding_keys(decisions),
                    "activeReferencesToCheck": active_refs,
                    "activeDiffs": {},
                    "changedAssets": [],
                    "cardVisualAudit": card_audit,
                    "skippedInactiveModules": inactive_refs,
                },
                indent=2,
                ensure_ascii=False,
            )
        )
        return 0

    split_commit = get_split_commit()
    active_diffs: dict[str, str] = {}
    all_changed_files: list[str] = []

    if (
        prev_commit != split_commit
        and (
            prev_commit == PRE_MODULARIZATION_COMMIT
            or is_ancestor(prev_commit, PRE_MODULARIZATION_COMMIT)
        )
    ):
        # Project was on monolithic SKILL.md prior to modularization.
        if prev_commit != PRE_MODULARIZATION_COMMIT:
            legacy_diff = get_git_diff_u2(prev_commit, PRE_MODULARIZATION_COMMIT, "SKILL.md")
            if legacy_diff:
                active_diffs["SKILL.md (legacy-pre-modularization)"] = legacy_diff
            all_changed_files.extend(get_changed_files(prev_commit, PRE_MODULARIZATION_COMMIT))

        # Now add only post-split diffs on active reference modules.
        if split_commit and split_commit != current_commit:
            post_changed = set(get_changed_files(split_commit, current_commit))
            all_changed_files.extend(post_changed)
            for ref in active_refs:
                if ref in post_changed:
                    diff_txt = get_git_diff_u2(split_commit, current_commit, ref)
                    if diff_txt:
                        active_diffs[ref] = diff_txt
    else:
        changed_set = set(get_changed_files(prev_commit, current_commit))
        if dirty_hash and dirty_hash != prev_dirty_hash:
            changed_set.update(get_working_tree_changed_files())
        all_changed_files.extend(changed_set)
        for ref in active_refs:
            if ref in changed_set:
                diff_txt = (
                    get_working_tree_diff_u2(prev_commit, ref)
                    if (dirty_hash and dirty_hash != prev_dirty_hash)
                    else get_git_diff_u2(prev_commit, current_commit, ref)
                )
                if diff_txt:
                    active_diffs[ref] = diff_txt

    new_keys = compute_new_onboarding_keys(decisions)
    changed_assets = filter_changed_assets(sorted(set(all_changed_files)), decisions)

    if not active_diffs and not new_keys and not changed_assets:
        if card_audit["needsCardVisualSync"]:
            print(
                json.dumps(
                    {
                        "status": "NEEDS_UPDATE",
                        "reason": "CARD_VISUAL_SYNC_NEEDED",
                        "previousCommit": prev_commit,
                        "currentSkillCommit": current_commit,
                        "decisions": decisions,
                        "mappedFiles": mapped_files,
                        "newOnboardingKeys": new_keys,
                        "activeDiffs": active_diffs,
                        "changedAssets": changed_assets,
                        "cardVisualAudit": card_audit,
                        "skippedInactiveModules": inactive_refs,
                    },
                    indent=2,
                    ensure_ascii=False,
                )
            )
            return 0
        if not args.no_auto_advance:
            manifest["appliedCommit"] = current_commit
            manifest["appliedAt"] = utc_now_iso()
            if dirty_hash:
                manifest["appliedDirtyHash"] = dirty_hash
            else:
                manifest.pop("appliedDirtyHash", None)
            write_manifest(project_root, manifest)
        print(
            json.dumps(
                {
                    "status": "NOOP_SYNCED",
                    "previousCommit": prev_commit,
                    "currentSkillCommit": current_commit,
                    "autoAdvancedManifest": not args.no_auto_advance,
                    "cardVisualAudit": card_audit,
                    "skippedInactiveModules": inactive_refs,
                },
                indent=2,
                ensure_ascii=False,
            )
        )
        return 0

    print(
        json.dumps(
            {
                "status": "NEEDS_UPDATE",
                "previousCommit": prev_commit,
                "currentSkillCommit": current_commit,
                "decisions": decisions,
                "mappedFiles": mapped_files,
                "newOnboardingKeys": new_keys,
                "activeDiffs": active_diffs,
                "changedAssets": changed_assets,
                "cardVisualAudit": card_audit,
                "skippedInactiveModules": inactive_refs,
            },
            indent=2,
            ensure_ascii=False,
        )
    )
    return 0


GAMIFICATION_FOCUS_CHOICES = (
    "all",
    "xp",
    "achievements",
    "fx",
    "avatars",
    "themes",
    "palettes",
    "sfx",
    "language",
    "loops",
)

VALID_THEMES = ("unity-dark-blue", "roblox-crimson", "scratch-orange")
VALID_COLOR_MODES = ("light-only", "light-and-dark")
VALID_LANGUAGES = ("bilingual", "pt-BR", "en")
VALID_TOPBAR_MODES = ("sticky", "static")
VALID_XP_CURVES = ("standard", "fast-50", "custom")
VALID_AVATAR_FORMATS = ("simplified", "full-hero", "none")
VALID_TIER_SCOPES = ("global-progressive-t0", "global-milestones-t2-t4", "avatar-only", "none")
VALID_GAMIFICATION_PALETTES = (
    "neon-blue",
    "crimson-rose",
    "solar-orange",
    "arcane-violet",
    "emerald-mint",
    "classic-spectrum",
)
THEME_TO_DEFAULT_PALETTE: dict[str, str] = {
    "unity-dark-blue": "neon-blue",
    "roblox-crimson": "crimson-rose",
    "scratch-orange": "solar-orange",
}
VALID_SFX_KITS = ("none", "retro", "suave")
VALID_MOTION_PROFILES = ("subtle", "balanced", "expressive", "none")
THEME_PHYSICS_MAP: dict[str, dict[str, Any]] = {
    "unity-dark-blue": {
        "curve": "snappy",
        "stiffness": 380,
        "damping": 32,
        "mass": 1,
        "durationMs": 380,
        "overshootPct": 1.2,
    },
    "roblox-crimson": {
        "curve": "bouncy",
        "stiffness": 340,
        "damping": 20,
        "mass": 1,
        "durationMs": 480,
        "overshootPct": 7.6,
    },
    "scratch-orange": {
        "curve": "gentle",
        "stiffness": 240,
        "damping": 22,
        "mass": 1,
        "durationMs": 460,
        "overshootPct": 3.1,
    },
}
GAMEPLAY_LOOP_REFS: tuple[tuple[str, str], ...] = (
    ("bossCombo", "references/loop-boss-combo.md"),
    ("dailyGoalCards", "references/loop-daily-cards.md"),
    ("mascotCampfire", "references/loop-mascot-campfire.md"),
    ("ioHorde", "references/loop-io-horde.md"),
)


def deep_merge_dicts(base: dict[str, Any], overrides: dict[str, Any]) -> dict[str, Any]:
    """Deep-merge overrides into a shallow copy of base without mutating inputs."""
    merged: dict[str, Any] = dict(base)
    for k, v in overrides.items():
        if isinstance(v, dict) and isinstance(merged.get(k), dict):
            merged[k] = deep_merge_dicts(merged[k], v)
        else:
            merged[k] = v
    return merged


def build_effective_gamification_decisions(
    base_decisions: dict[str, Any],
    overrides: dict[str, Any],
) -> tuple[dict[str, Any], list[str]]:
    """Combine manifest decisions with overrides and fill effective defaults."""
    combined = deep_merge_dicts(base_decisions, overrides)
    warnings: list[str] = []

    raw_sfx = combined.get("sfx", "none")
    if raw_sfx in (None, False, ""):
        combined["sfx"] = "none"

    defaults: dict[str, Any] = {
        "theme": "unity-dark-blue",
        "colorMode": "light-and-dark",
        "language": "bilingual",
        "topbarMode": "sticky",
        "xpCurve": "standard",
        "avatarCardFormat": "simplified",
        "tierVisualScope": "global-progressive-t0",
        "paletteSwitcher": True,
        "sfx": "none",
        "cursorFx": True,
        "mobileTouch": True,
        "motionProfile": "balanced",
    }
    for k, default_val in defaults.items():
        if combined.get(k) is None:
            combined[k] = default_val
    if combined.get("gamificationPalette") is None:
        combined["gamificationPalette"] = THEME_TO_DEFAULT_PALETTE.get(
            str(combined.get("theme")), "neon-blue"
        )

    base_loops = {
        "bossCombo": False,
        "dailyGoalCards": False,
        "mascotCampfire": False,
        "ioHorde": False,
    }
    existing_loops = combined.get("gameplayModules")
    if isinstance(existing_loops, dict):
        for loop_key, loop_val in existing_loops.items():
            base_loops[loop_key] = bool(loop_val)
    combined["gameplayModules"] = base_loops

    enum_checks: tuple[tuple[str, tuple[str, ...]], ...] = (
        ("theme", VALID_THEMES),
        ("colorMode", VALID_COLOR_MODES),
        ("language", VALID_LANGUAGES),
        ("topbarMode", VALID_TOPBAR_MODES),
        ("xpCurve", VALID_XP_CURVES),
        ("avatarCardFormat", VALID_AVATAR_FORMATS),
        ("tierVisualScope", VALID_TIER_SCOPES),
        ("gamificationPalette", VALID_GAMIFICATION_PALETTES),
        ("sfx", VALID_SFX_KITS),
        ("motionProfile", VALID_MOTION_PROFILES),
    )
    for key, allowed in enum_checks:
        val = combined.get(key)
        if val not in allowed:
            warnings.append(
                f"Valor '{val}' fora do padrão para '{key}' (esperado: {', '.join(allowed)})."
            )

    has_gameplay = any(v is True for v in base_loops.values())
    if (
        combined.get("avatarCardFormat") == "none"
        and combined.get("tierVisualScope") in ("avatar-only", "none")
        and not has_gameplay
    ):
        warnings.append(
            "avatarCardFormat='none' com tierVisualScope='avatar-only' e nenhum gameplayModule ativo desativa toda a gamificação visível."
        )

    return combined, warnings


def select_focused_gamification_refs(
    focus: str,
    decisions: dict[str, Any],
    active_refs: list[str],
) -> list[str]:
    """Select minimal reference files for the requested gamification focus."""
    active_set = set(active_refs)
    ordered: list[str] = ["references/gamification.md"]

    def add_if(ref: str, condition: bool = True) -> None:
        if condition and ref not in ordered:
            ordered.append(ref)

    if focus == "all":
        for ref in (
            "references/visual-core.md",
            "references/i18n.md",
            "references/xp-tiers.md",
            "references/color-palettes.md",
            "references/mobile-touch-animations.md",
            "references/motion-and-fx.md",
            "references/sfx.md",
        ):
            add_if(ref, ref in active_set)
        for _, loop_ref in GAMEPLAY_LOOP_REFS:
            add_if(loop_ref, loop_ref in active_set)
        add_if("references/checklist.md", "references/checklist.md" in active_set)
        return ordered

    if focus in ("xp", "achievements"):
        add_if("references/xp-tiers.md", "references/xp-tiers.md" in active_set)
        add_if("references/i18n.md")
    elif focus == "fx":
        add_if("references/xp-tiers.md", "references/xp-tiers.md" in active_set)
        add_if(
            "references/mobile-touch-animations.md",
            "references/mobile-touch-animations.md" in active_set,
        )
        add_if(
            "references/motion-and-fx.md",
            "references/motion-and-fx.md" in active_set,
        )
    elif focus == "avatars":
        add_if("references/xp-tiers.md", "references/xp-tiers.md" in active_set)
        add_if("references/visual-core.md")
        add_if(
            "references/mobile-touch-animations.md",
            "references/mobile-touch-animations.md" in active_set,
        )
        add_if(
            "references/motion-and-fx.md",
            "references/motion-and-fx.md" in active_set,
        )
    elif focus in ("themes", "palettes"):
        add_if("references/color-palettes.md", "references/color-palettes.md" in active_set)
        add_if("references/visual-core.md")
        add_if("references/xp-tiers.md", "references/xp-tiers.md" in active_set)
    elif focus == "sfx":
        add_if("references/sfx.md", decisions.get("sfx") != "none")
        add_if("references/i18n.md")
    elif focus == "language":
        add_if("references/i18n.md")
        add_if("references/visual-core.md")
    elif focus == "loops":
        add_if("references/xp-tiers.md", "references/xp-tiers.md" in active_set)
        for _, loop_ref in GAMEPLAY_LOOP_REFS:
            add_if(loop_ref, loop_ref in active_set)

    return ordered


def cmd_gamification(args: argparse.Namespace) -> int:
    project_root = Path(args.project_root).resolve()
    manifest = load_manifest(project_root)
    current_commit = get_current_skill_commit()
    detected_stack = detect_stack(project_root)

    overrides: dict[str, Any] = {}
    if args.decisions_json:
        try:
            parsed = json.loads(args.decisions_json)
            if isinstance(parsed, dict):
                overrides = parsed
        except json.JSONDecodeError as exc:
            print(json.dumps({"error": f"Invalid --decisions-json: {exc}"}, ensure_ascii=False))
            return 1

    base_decisions = manifest.get("decisions", {}) if manifest else {}
    effective_decisions, warnings = build_effective_gamification_decisions(
        base_decisions, overrides
    )
    gamification_enabled = is_module_active("xpTiers", effective_decisions)
    active_refs, inactive_refs = evaluate_modules(effective_decisions)
    focused_refs = select_focused_gamification_refs(
        args.focus, effective_decisions, active_refs
    )

    mapped_files = manifest.get("mappedFiles", {}) if manifest else {}
    relevant_keys = {
        "tokens",
        "topbar",
        "layout",
        "i18n",
        "gamificationEngine",
        "avatarCard",
        "sfx",
    }
    relevant_mapped = {
        k: v
        for k, v in mapped_files.items()
        if k in relevant_keys or "card" in k.lower()
    }
    card_audit = (
        audit_project_cards(project_root, effective_decisions, mapped_files)
        if manifest is not None
        else None
    )

    sfx_kit = effective_decisions.get("sfx", "none")
    capabilities = {
        "xp": {
            "enabled": gamification_enabled,
            "goal": effective_decisions.get("goal"),
            "segment": effective_decisions.get("segment"),
            "xpCurve": effective_decisions.get("xpCurve"),
            "tiersCount": 6,
            "prestigeEnabled": True,
        },
        "achievements": {
            "enabled": gamification_enabled,
            "cosmeticSlots": ["title", "aura", "crest", "celebration"],
            "individualToggle": True,
        },
        "visualEffects": {
            "tierVisualScope": effective_decisions.get("tierVisualScope"),
            "cursorFx": effective_decisions.get("cursorFx", True),
            "mobileTouch": effective_decisions.get("mobileTouch", True),
            "motionProfile": effective_decisions.get("motionProfile", "balanced"),
            "themePhysics": THEME_PHYSICS_MAP.get(
                str(effective_decisions.get("theme")),
                THEME_PHYSICS_MAP["unity-dark-blue"],
            ),
            "foilShimmer": effective_decisions.get("tierVisualScope") != "avatar-only",
            "reducedMotionFallback": True,
        },
        "avatars": {
            "avatarCardFormat": effective_decisions.get("avatarCardFormat"),
            "topbarMiniAvatar": effective_decisions.get("avatarCardFormat") != "none",
            "topbarMode": effective_decisions.get("topbarMode"),
            "hubPopupTabs": ["overview", "tiers", "achievements"],
            "evolutionStages": 6,
        },
        "themes": {
            "theme": effective_decisions.get("theme"),
            "colorMode": effective_decisions.get("colorMode"),
            "gamificationPalette": effective_decisions.get("gamificationPalette"),
            "paletteSwitcher": effective_decisions.get("paletteSwitcher", True),
            "availablePalettes": list(VALID_GAMIFICATION_PALETTES),
            "lightFirst": True,
            "roundedCorners": True,
        },
        "sfx": {
            "kit": sfx_kit,
            "enabled": sfx_kit != "none",
            "optInDefaultOff": True,
            "assetsDir": f"assets/SFX/{sfx_kit}" if sfx_kit in ("retro", "suave") else None,
        },
        "language": {
            "mode": effective_decisions.get("language"),
            "bilingualSupported": effective_decisions.get("language") == "bilingual",
            "footerSignature": "http://cmbelem.vercel.app/",
        },
        "gameplayLoops": effective_decisions.get("gameplayModules", {}),
    }

    payload = {
        "subcommand": "gamification",
        "focus": args.focus,
        "manifestExists": manifest is not None,
        "manifestPath": MANIFEST_REL_PATH.as_posix(),
        "skillPathRelative": compute_relative_skill_path(project_root),
        "currentSkillCommit": current_commit,
        "appliedCommit": manifest.get("appliedCommit") if manifest else None,
        "detectedStack": (manifest.get("stack") if manifest else None) or detected_stack,
        "gamificationEnabled": gamification_enabled,
        "decisions": effective_decisions,
        "capabilities": capabilities,
        "activeGamificationReferences": focused_refs,
        "activeReferences": active_refs,
        "skippedInactiveModules": inactive_refs,
        "relevantMappedFiles": relevant_mapped,
        "cardVisualAudit": card_audit,
        "warnings": warnings,
    }
    print(json.dumps(payload, indent=2, ensure_ascii=False))
    return 0


MOTION_SCAN_EXTENSIONS = {".css", ".scss", ".tsx", ".jsx", ".vue", ".svelte", ".html"}
LAYOUT_THRASH_RE = re.compile(
    r"\btransition\s*:\s*(?!none\b)[^;{}\n]*\b(?:width|height|top|left|right|bottom|margin|padding|font-size)\b",
    re.IGNORECASE,
)
PERMANENT_WILL_CHANGE_RE = re.compile(r"\bwill-change\s*:\s*[^;{}\n]+", re.IGNORECASE)
ANIM_OR_TRANSITION_RE = re.compile(r"@keyframes\b|\btransition\s*:\s*(?!none\b)", re.IGNORECASE)
GSAP_CALL_RE = re.compile(r"\bgsap\.(?:to|from|fromTo|timeline)\s*\(")
GSAP_SAFE_RE = re.compile(r"\b(?:useGSAP|gsap\.context)\b")


def audit_project_motion(project_root: Path) -> dict[str, Any]:
    """Perform a fast, deterministic static audit of motion & 60/120 FPS health."""
    animation_libs: list[str] = []
    pkg_file = project_root / "package.json"
    if pkg_file.exists():
        try:
            pkg = json.loads(pkg_file.read_text(encoding="utf-8", errors="replace"))
        except json.JSONDecodeError:
            pkg = {}
        deps = {**pkg.get("dependencies", {}), **pkg.get("devDependencies", {})}
        for lib in ("gsap", "@gsap/react", "framer-motion", "motion"):
            if lib in deps:
                animation_libs.append(lib)

    has_gsap = "gsap" in animation_libs
    has_framer = "framer-motion" in animation_libs or "motion" in animation_libs
    conflicting_engines = has_gsap and has_framer

    scan_roots = [
        p
        for p in (
            project_root / "src",
            project_root / "app",
            project_root / "components",
            project_root / "pages",
            project_root / "styles",
        )
        if p.exists() and p.is_dir()
    ]
    if not scan_roots:
        scan_roots = [project_root]

    layout_thrash: list[str] = []
    permanent_will_change: list[str] = []
    missing_reduced_motion: list[str] = []
    unscoped_gsap: list[str] = []

    seen: set[Path] = set()
    for root in scan_roots:
        for dirpath, dirnames, filenames in os.walk(root):
            dirnames[:] = [d for d in dirnames if d not in UI_IGNORE_DIRS and d != "tests"]
            for fname in filenames:
                fpath = Path(dirpath) / fname
                ext = fpath.suffix.lower()
                if fpath in seen or ext not in MOTION_SCAN_EXTENSIONS:
                    continue
                seen.add(fpath)
                rel = fpath.relative_to(project_root).as_posix()
                text = fpath.read_text(encoding="utf-8", errors="replace")

                if LAYOUT_THRASH_RE.search(text):
                    layout_thrash.append(rel)

                if ext in (".css", ".scss"):
                    if PERMANENT_WILL_CHANGE_RE.search(text):
                        # Flag if will-change is used outside hover/active/interactive state selectors
                        lines = text.splitlines()
                        for idx, line in enumerate(lines):
                            if PERMANENT_WILL_CHANGE_RE.search(line):
                                ctx = "\n".join(lines[max(0, idx - 3) : idx + 1])
                                if not any(tok in ctx for tok in (":hover", ":active", ".is-")):
                                    permanent_will_change.append(rel)
                                    break
                    if ANIM_OR_TRANSITION_RE.search(text) and "prefers-reduced-motion" not in text:
                        missing_reduced_motion.append(rel)

                if ext in (".tsx", ".jsx") and GSAP_CALL_RE.search(text) and not GSAP_SAFE_RE.search(text):
                    unscoped_gsap.append(rel)

    for lst in (layout_thrash, permanent_will_change, missing_reduced_motion, unscoped_gsap):
        lst.sort()

    needs_attention = bool(
        conflicting_engines
        or layout_thrash
        or permanent_will_change
        or missing_reduced_motion
        or unscoped_gsap
    )
    return {
        "scannedFilesCount": len(seen),
        "animationLibraries": animation_libs,
        "conflictingAnimationEngines": conflicting_engines,
        "layoutThrashingAnimations": layout_thrash,
        "permanentWillChange": permanent_will_change,
        "missingReducedMotionCss": missing_reduced_motion,
        "unscopedGsapInReact": unscoped_gsap,
        "needsMotionAttention": needs_attention,
    }


def cmd_motion(args: argparse.Namespace) -> int:
    project_root = Path(args.project_root).resolve()
    manifest = load_manifest(project_root)
    current_commit = get_current_skill_commit()
    detected_stack = detect_stack(project_root)

    overrides: dict[str, Any] = {}
    if args.decisions_json:
        try:
            parsed = json.loads(args.decisions_json)
            if isinstance(parsed, dict):
                overrides = parsed
        except json.JSONDecodeError as exc:
            print(json.dumps({"error": f"Invalid --decisions-json: {exc}"}, ensure_ascii=False))
            return 1
    if getattr(args, "profile", None):
        overrides["motionProfile"] = args.profile

    base_decisions = manifest.get("decisions", {}) if manifest else {}
    effective_decisions, warnings = build_effective_gamification_decisions(base_decisions, overrides)
    theme = str(effective_decisions.get("theme", "unity-dark-blue"))
    motion_profile = str(effective_decisions.get("motionProfile", "balanced"))
    theme_physics = THEME_PHYSICS_MAP.get(theme, THEME_PHYSICS_MAP["unity-dark-blue"])
    active_refs, inactive_refs = evaluate_modules(effective_decisions)

    motion_refs = [
        ref
        for ref in ("references/motion-and-fx.md", "references/mobile-touch-animations.md")
        if ref in active_refs
    ]
    mapped_files = manifest.get("mappedFiles", {}) if manifest else {}
    relevant_keys = {"tokens", "topbar", "layout", "avatarCard", "gamificationEngine"}
    relevant_mapped = {
        k: v for k, v in mapped_files.items() if k in relevant_keys or "card" in k.lower()
    }

    motion_audit = audit_project_motion(project_root)
    libs = motion_audit["animationLibraries"]
    is_react_or_next = "next" in detected_stack or "react" in detected_stack
    if "framer-motion" in libs or "motion" in libs:
        layer2_opt_in = "existing-framer-motion-lazy"
    elif is_react_or_next:
        layer2_opt_in = "gsap-useGSAP-opt-in"
    else:
        layer2_opt_in = "native-platform-springs"

    payload = {
        "subcommand": "motion",
        "auditRequested": bool(getattr(args, "audit", False)),
        "manifestExists": manifest is not None,
        "manifestPath": MANIFEST_REL_PATH.as_posix(),
        "skillPathRelative": compute_relative_skill_path(project_root),
        "currentSkillCommit": current_commit,
        "appliedCommit": manifest.get("appliedCommit") if manifest else None,
        "detectedStack": (manifest.get("stack") if manifest else None) or detected_stack,
        "theme": theme,
        "motionProfile": motion_profile,
        "themePhysics": theme_physics,
        "recommendedArchitecture": {
            "layer1": "css-first-linear-springs",
            "layer2OptIn": layer2_opt_in,
            "auditorSubagent": "agents/cami-motion-auditor.md",
        },
        "activeMotionReferences": motion_refs,
        "activeReferences": active_refs,
        "skippedInactiveModules": inactive_refs,
        "relevantMappedFiles": relevant_mapped,
        "motionAudit": motion_audit,
        "warnings": warnings,
    }
    print(json.dumps(payload, indent=2, ensure_ascii=False))
    return 0


def cmd_plan_topbar(args: argparse.Namespace) -> int:
    project_root = Path(args.project_root).resolve()
    manifest = load_manifest(project_root)
    current_commit = get_current_skill_commit()
    detected_stack = detect_stack(project_root)

    if manifest is None:
        print(
            json.dumps(
                {
                    "manifestExists": False,
                    "manifestPath": MANIFEST_REL_PATH.as_posix(),
                    "skillPathRelative": compute_relative_skill_path(project_root),
                    "currentSkillCommit": current_commit,
                    "appliedCommit": None,
                    "detectedStack": detected_stack,
                    "currentTopbarMode": None,
                    "avatarCardFormat": None,
                    "gameplayModules": {},
                    "relevantMappedFiles": {},
                },
                indent=2,
                ensure_ascii=False,
            )
        )
        return 0

    decisions = manifest.get("decisions", {})
    mapped_files = manifest.get("mappedFiles", {})
    relevant_keys = {"topbar", "layout", "avatarCard", "gamificationEngine", "tokens", "i18n"}
    relevant_mapped = {k: v for k, v in mapped_files.items() if k in relevant_keys}

    print(
        json.dumps(
            {
                "manifestExists": True,
                "manifestPath": MANIFEST_REL_PATH.as_posix(),
                "skillPathRelative": compute_relative_skill_path(project_root),
                "currentSkillCommit": current_commit,
                "appliedCommit": manifest.get("appliedCommit"),
                "detectedStack": manifest.get("stack") or detected_stack,
                "currentTopbarMode": decisions.get("topbarMode"),
                "avatarCardFormat": decisions.get("avatarCardFormat", "simplified"),
                "gameplayModules": decisions.get("gameplayModules", {}),
                "relevantMappedFiles": relevant_mapped,
            },
            indent=2,
            ensure_ascii=False,
        )
    )
    return 0


def cmd_save_manifest(args: argparse.Namespace) -> int:
    project_root = Path(args.project_root).resolve()
    if args.json:
        raw_data = json.loads(args.json)
    elif args.from_file:
        raw_data = json.loads(
            Path(args.from_file).read_text(encoding="utf-8", errors="replace")
        )
    else:
        print(json.dumps({"error": "Provide --json or --from-file."}))
        return 1

    commit = args.commit or raw_data.get("appliedCommit") or get_current_skill_commit()
    dirty_hash = get_working_tree_diff_hash()
    manifest: dict[str, Any] = {
        "schemaVersion": 1,
        "skillPath": raw_data.get("skillPath") or compute_relative_skill_path(project_root),
        "appliedCommit": commit,
        "appliedAt": utc_now_iso(),
        "stack": raw_data.get("stack") or detect_stack(project_root),
        "decisions": raw_data.get("decisions", {}),
        "mappedFiles": raw_data.get("mappedFiles", {}),
    }
    if dirty_hash:
        manifest["appliedDirtyHash"] = dirty_hash
    saved_path = write_manifest(project_root, manifest)
    print(
        json.dumps(
            {
                "saved": True,
                "manifestPath": str(saved_path),
                "appliedCommit": commit,
            },
            indent=2,
            ensure_ascii=False,
        )
    )
    return 0


def parse_json_value(raw: str) -> Any:
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return raw


def cmd_mark_synced(args: argparse.Namespace) -> int:
    project_root = Path(args.project_root).resolve()
    manifest = load_manifest(project_root)
    if manifest is None:
        print(json.dumps({"error": "Manifest not found. Run save-manifest first."}))
        return 1

    decisions = manifest.setdefault("decisions", {})
    for item in args.set_decision or []:
        if "=" not in item:
            continue
        k, v = item.split("=", 1)
        set_nested_key(decisions, k.strip(), parse_json_value(v.strip()))

    mapped = manifest.setdefault("mappedFiles", {})
    for item in args.map_file or []:
        if "=" not in item:
            continue
        role, path = item.split("=", 1)
        mapped[role.strip()] = path.strip()

    old_commit = manifest.get("appliedCommit")
    new_commit = get_current_skill_commit()
    dirty_hash = get_working_tree_diff_hash()
    if args.keep_commit and old_commit:
        scope = getattr(args, "scope", None)
        if scope == "gamification":
            manifest["gamificationUpdatedAt"] = utc_now_iso()
        elif scope == "motion":
            manifest["motionUpdatedAt"] = utc_now_iso()
        else:
            manifest["topbarUpdatedAt"] = utc_now_iso()
    else:
        manifest["appliedCommit"] = new_commit
        manifest["appliedAt"] = utc_now_iso()
        if dirty_hash:
            manifest["appliedDirtyHash"] = dirty_hash
        else:
            manifest.pop("appliedDirtyHash", None)
    saved_path = write_manifest(project_root, manifest)

    print(
        json.dumps(
            {
                "synced": True,
                "manifestPath": str(saved_path),
                "previousCommit": old_commit,
                "appliedCommit": manifest.get("appliedCommit"),
                "keptCommit": bool(args.keep_commit and old_commit),
            },
            indent=2,
            ensure_ascii=False,
        )
    )
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Camis GameDev skill synchronization helper."
    )
    sub = parser.add_subparsers(dest="command", required=True)

    p_inspect = sub.add_parser("inspect", help="Inspect project & skill state.")
    p_inspect.add_argument("--project-root", required=True)
    p_inspect.set_defaults(func=cmd_inspect)

    p_refs = sub.add_parser("list-active-refs", help="List active reference files.")
    p_refs.add_argument("--project-root")
    p_refs.add_argument("--decisions-json")
    p_refs.set_defaults(func=cmd_list_active_refs)

    p_plan = sub.add_parser("plan-update", help="Compute minimal diff for update.")
    p_plan.add_argument("--project-root", required=True)
    p_plan.add_argument("--no-auto-advance", action="store_true")
    p_plan.set_defaults(func=cmd_plan_update)

    p_topbar = sub.add_parser("plan-topbar", help="Inspect topbar & mini-avatar state without full diff.")
    p_topbar.add_argument("--project-root", required=True)
    p_topbar.set_defaults(func=cmd_plan_topbar)

    p_gam = sub.add_parser(
        "gamification",
        aliases=["plan-gamification"],
        help="Inspect, validate, and plan gamification capabilities without full repo scan.",
    )
    p_gam.add_argument("--project-root", default=".")
    p_gam.add_argument("--focus", choices=GAMIFICATION_FOCUS_CHOICES, default="all")
    p_gam.add_argument("--decisions-json")
    p_gam.set_defaults(func=cmd_gamification)

    p_motion = sub.add_parser(
        "motion",
        aliases=["plan-motion"],
        help="Inspect motion profile, theme physics, and 60/120 FPS static audit.",
    )
    p_motion.add_argument("--project-root", default=".")
    p_motion.add_argument("--profile", choices=VALID_MOTION_PROFILES, default=None)
    p_motion.add_argument("--audit", action="store_true")
    p_motion.add_argument("--decisions-json")
    p_motion.set_defaults(func=cmd_motion)

    p_save = sub.add_parser("save-manifest", help="Write .agents/cami-brand.json.")
    p_save.add_argument("--project-root", required=True)
    p_save.add_argument("--json")
    p_save.add_argument("--from-file")
    p_save.add_argument("--commit")
    p_save.set_defaults(func=cmd_save_manifest)

    p_mark = sub.add_parser("mark-synced", help="Advance appliedCommit to HEAD.")
    p_mark.add_argument("--project-root", required=True)
    p_mark.add_argument("--set-decision", action="append")
    p_mark.add_argument("--map-file", action="append")
    p_mark.add_argument("--keep-commit", action="store_true")
    p_mark.add_argument("--scope", choices=["topbar", "gamification", "motion"], default=None)
    p_mark.set_defaults(func=cmd_mark_synced)

    return parser


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())

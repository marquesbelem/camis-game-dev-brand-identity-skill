import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SYNC_PY = ROOT / "scripts" / "cami_sync.py"


class GamificationSubcommandTests(unittest.TestCase):
    def test_subcommand_discoverability_and_plugin_manifest(self):
        skill_file = ROOT / "skills" / "cami-gamification" / "SKILL.md"
        self.assertTrue(skill_file.exists())
        skill_lines = skill_file.read_text(encoding="utf-8").splitlines()
        self.assertLessEqual(len(skill_lines), 110)
        skill_text = "\n".join(skill_lines)
        self.assertIn("name: cami-gamification", skill_text)
        self.assertIn("references/gamification.md", skill_text)

        plugin = json.loads((ROOT / "plugin.json").read_text(encoding="utf-8"))
        allowed_top_keys = {
            "name",
            "displayName",
            "description",
            "version",
            "logo",
            "author",
            "homepage",
            "repository",
            "suggestedPrompts",
            "disabled",
        }
        self.assertTrue(set(plugin.keys()).issubset(allowed_top_keys))
        self.assertLessEqual(len(plugin["suggestedPrompts"]), 3)
        self.assertIn("/cami-gamification", plugin["description"])
        self.assertTrue(any("/cami-gamification" in p for p in plugin["suggestedPrompts"]))

        for doc_path in (
            ROOT / "SKILL.md",
            ROOT / "skills" / "cami-init" / "SKILL.md",
            ROOT / "skills" / "cami-update" / "SKILL.md",
            ROOT / "README.md",
        ):
            content = doc_path.read_text(encoding="utf-8")
            self.assertIn("cami-gamification", content)
        self.assertIn("references/gamification.md", (ROOT / "SKILL.md").read_text(encoding="utf-8"))
        self.assertIn("gamification.md", (ROOT / "README.md").read_text(encoding="utf-8"))

        res_help = subprocess.run(
            [sys.executable, str(SYNC_PY), "--help"],
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=True,
        )
        self.assertIn("gamification", res_help.stdout)

        res_sub_help = subprocess.run(
            [sys.executable, str(SYNC_PY), "gamification", "--help"],
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=True,
        )
        self.assertIn("--focus", res_sub_help.stdout)

    def test_brand_identity_and_bilingual_microcopy_contracts(self):
        ref = (ROOT / "references" / "gamification.md").read_text(encoding="utf-8")
        for expected in (
            "16px–24px",
            "9999px",
            'data-theme="light"',
            "Dark Mode",
            "sem arquétipos",
            "http://cmbelem.vercel.app/",
            "--accent",
            "--tier-",
            "prefers-reduced-motion: reduce",
            "`hud.level`",
            "`hub.title`",
            "`tier.xpLocked`",
            "`ach.toggleEquip`",
            "`sfx.toggleOn`",
        ):
            self.assertIn(expected, ref)

    def test_cli_gamification_uninitialized_project(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            (tmp_path / "package.json").write_text(
                json.dumps({"dependencies": {"react": "^19.0.0", "tailwindcss": "^4.0.0"}}),
                encoding="utf-8",
            )
            res = subprocess.run(
                [sys.executable, str(SYNC_PY), "gamification", "--project-root", str(tmp_path)],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )
            data = json.loads(res.stdout)
            self.assertFalse(data["manifestExists"])
            self.assertEqual(data["detectedStack"], "react-tailwind")
            self.assertTrue(data["gamificationEnabled"])
            for cap in (
                "xp",
                "achievements",
                "visualEffects",
                "avatars",
                "themes",
                "sfx",
                "language",
                "gameplayLoops",
            ):
                self.assertIn(cap, data["capabilities"])
            refs = data["activeGamificationReferences"]
            self.assertIn("references/gamification.md", refs)
            self.assertIn("references/xp-tiers.md", refs)
            self.assertNotIn("references/pix.md", refs)
            self.assertNotIn("references/sfx.md", refs)
            self.assertNotIn("references/loop-boss-combo.md", refs)

    def test_cli_gamification_existing_manifest_non_conflict_and_focus(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            manifest_payload = {
                "decisions": {
                    "theme": "roblox-crimson",
                    "colorMode": "light-and-dark",
                    "language": "bilingual",
                    "pixSupport": True,
                    "bookShelves": True,
                    "topbarMode": "static",
                    "avatarCardFormat": "simplified",
                    "tierVisualScope": "global-progressive-t0",
                    "sfx": "none",
                },
                "mappedFiles": {
                    "tokens": "src/styles/tokens.css",
                    "topbar": "src/components/Topbar.tsx",
                    "taskCard": "src/components/TaskCard.tsx",
                },
            }
            subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "save-manifest",
                    "--project-root",
                    str(tmp_path),
                    "--json",
                    json.dumps(manifest_payload),
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )

            res = subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "gamification",
                    "--project-root",
                    str(tmp_path),
                    "--decisions-json",
                    json.dumps({"sfx": "retro", "gameplayModules": {"bossCombo": True}}),
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )
            data = json.loads(res.stdout)
            self.assertTrue(data["manifestExists"])
            self.assertTrue(data["decisions"]["pixSupport"])
            self.assertTrue(data["decisions"]["bookShelves"])
            self.assertEqual(data["decisions"]["topbarMode"], "static")
            self.assertEqual(data["capabilities"]["sfx"]["assetsDir"], "assets/SFX/retro")
            refs = data["activeGamificationReferences"]
            self.assertIn("references/sfx.md", refs)
            self.assertIn("references/loop-boss-combo.md", refs)
            self.assertNotIn("references/pix.md", refs)
            self.assertNotIn("references/ethical-monetization.md", refs)
            self.assertNotIn("references/loop-io-horde.md", refs)

            res_sfx = subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "gamification",
                    "--project-root",
                    str(tmp_path),
                    "--focus",
                    "sfx",
                    "--decisions-json",
                    json.dumps({"sfx": "suave"}),
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )
            sfx_data = json.loads(res_sfx.stdout)
            self.assertEqual(
                sfx_data["activeGamificationReferences"],
                ["references/gamification.md", "references/sfx.md", "references/i18n.md"],
            )

            res_lang = subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "gamification",
                    "--project-root",
                    str(tmp_path),
                    "--focus",
                    "language",
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )
            lang_data = json.loads(res_lang.stdout)
            self.assertEqual(
                lang_data["activeGamificationReferences"],
                ["references/gamification.md", "references/i18n.md", "references/visual-core.md"],
            )

            res_disabled = subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "gamification",
                    "--project-root",
                    str(tmp_path),
                    "--decisions-json",
                    json.dumps(
                        {
                            "avatarCardFormat": "none",
                            "tierVisualScope": "avatar-only",
                            "gameplayModules": {
                                "bossCombo": False,
                                "dailyGoalCards": False,
                                "mascotCampfire": False,
                                "ioHorde": False,
                            },
                        }
                    ),
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )
            disabled_data = json.loads(res_disabled.stdout)
            self.assertFalse(disabled_data["gamificationEnabled"])
            self.assertTrue(disabled_data["warnings"])

            res_global_no_avatar = subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "gamification",
                    "--project-root",
                    str(tmp_path),
                    "--decisions-json",
                    json.dumps(
                        {
                            "avatarCardFormat": "none",
                            "tierVisualScope": "global-progressive-t0",
                        }
                    ),
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )
            global_no_avatar = json.loads(res_global_no_avatar.stdout)
            self.assertTrue(global_no_avatar["gamificationEnabled"])
            self.assertFalse(global_no_avatar["capabilities"]["avatars"]["topbarMiniAvatar"])
            self.assertTrue(global_no_avatar["capabilities"]["visualEffects"]["foilShimmer"])

    def test_mark_synced_keep_commit_gamification_scope(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "save-manifest",
                    "--project-root",
                    str(tmp_path),
                    "--commit",
                    "abc1234",
                    "--json",
                    json.dumps({"decisions": {"sfx": "none"}, "mappedFiles": {}}),
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )

            subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "mark-synced",
                    "--project-root",
                    str(tmp_path),
                    "--keep-commit",
                    "--scope",
                    "gamification",
                    "--set-decision",
                    'sfx="suave"',
                    "--map-file",
                    "gamificationEngine=src/xp.ts",
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )

            manifest = json.loads((tmp_path / ".agents" / "cami-brand.json").read_text(encoding="utf-8"))
            self.assertEqual(manifest["appliedCommit"], "abc1234")
            self.assertEqual(manifest["decisions"]["sfx"], "suave")
            self.assertEqual(manifest["mappedFiles"]["gamificationEngine"], "src/xp.ts")
            self.assertIn("gamificationUpdatedAt", manifest)


if __name__ == "__main__":
    unittest.main()

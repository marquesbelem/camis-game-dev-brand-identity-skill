import json
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SYNC_PY = ROOT / "scripts" / "cami_sync.py"
DEMO_DIR = ROOT / "demo" / "xp-visual-progression"


def _luminance(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    rgb = [int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def _contrast_ratio(c1: str, c2: str) -> float:
    l1, l2 = _luminance(c1), _luminance(c2)
    return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)


class ColorPaletteSkillTests(unittest.TestCase):
    def test_progressive_disclosure_palette_docs(self):
        skill_md = (ROOT / "SKILL.md").read_text(encoding="utf-8")
        onboarding_md = (ROOT / "references" / "onboarding.md").read_text(encoding="utf-8")
        palette_ref = (ROOT / "references" / "color-palettes.md").read_text(encoding="utf-8")
        readme_md = (ROOT / "README.md").read_text(encoding="utf-8")

        self.assertIn("references/color-palettes.md", skill_md)
        self.assertIn("@onboarding-key: gamificationPalette", onboarding_md)
        self.assertIn("@onboarding-key: paletteSwitcher", onboarding_md)
        self.assertIn("WCAG AA", palette_ref)
        self.assertIn("http://cmbelem.vercel.app/", palette_ref)
        self.assertIn("references/color-palettes.md", readme_md)

    def test_cami_sync_palette_support(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            res = subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "gamification",
                    "--project-root",
                    str(tmp_path),
                    "--focus",
                    "palettes",
                    "--decisions-json",
                    json.dumps({"theme": "roblox-crimson"}),
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )
            data = json.loads(res.stdout)
            self.assertEqual(data["decisions"]["gamificationPalette"], "crimson-rose")
            self.assertTrue(data["decisions"]["paletteSwitcher"])
            self.assertEqual(
                data["capabilities"]["themes"]["availablePalettes"],
                [
                    "neon-blue",
                    "crimson-rose",
                    "solar-orange",
                    "arcane-violet",
                    "emerald-mint",
                    "classic-spectrum",
                ],
            )
            self.assertIn("references/color-palettes.md", data["activeGamificationReferences"])
            self.assertEqual(data["warnings"], [])

            res_bad = subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "gamification",
                    "--project-root",
                    str(tmp_path),
                    "--decisions-json",
                    json.dumps({"gamificationPalette": "invalid-palette"}),
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )
            bad_data = json.loads(res_bad.stdout)
            self.assertTrue(any("gamificationPalette" in w for w in bad_data["warnings"]))

    def test_wcag_aa_contrast_all_palettes_light_and_dark(self):
        app_js = (DEMO_DIR / "app.js").read_text(encoding="utf-8")
        extract_script = (
            "const fs = require('fs');"
            "const vm = require('vm');"
            f"const src = fs.readFileSync({json.dumps(str(DEMO_DIR / 'app.js'))}, 'utf8');"
            "const m = src.match(/const TIERS = (\\[[\\s\\S]*?\\]);[\\s\\S]*?const GAMIFICATION_PALETTES = (\\{[\\s\\S]*?\\});/);"
            "const s = {};"
            "vm.runInNewContext('const TIERS=' + m[1] + ';const GAMIFICATION_PALETTES=' + m[2] + ';this.P=GAMIFICATION_PALETTES;', s);"
            "console.log(JSON.stringify(s.P));"
        )
        res = subprocess.run(
            ["node", "-e", extract_script],
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=True,
        )
        palettes = json.loads(res.stdout)
        self.assertEqual(len(palettes), 6)

        for pid, pal in palettes.items():
            for mode_name, surf, surf_alt in (("light", "#FFFFFF", "#F1F5F9"), ("dark", "#0F172A", "#1E293B")):
                m = pal[mode_name]
                self.assertGreaterEqual(_contrast_ratio(m["accent"], m["accentFg"]), 4.5, f"{pid} {mode_name} accent")
                self.assertGreaterEqual(_contrast_ratio(m["accentStrong"], m["accentFg"]), 4.5, f"{pid} {mode_name} accentStrong")
                self.assertGreaterEqual(_contrast_ratio(m["badge1"], m["badgeFg"]), 4.5, f"{pid} {mode_name} badge1")
                self.assertGreaterEqual(_contrast_ratio(m["badge2"], m["badgeFg"]), 4.5, f"{pid} {mode_name} badge2")
                self.assertGreaterEqual(_contrast_ratio(m["ink"], surf), 4.5, f"{pid} {mode_name} ink vs surface")
                self.assertGreaterEqual(_contrast_ratio(m["ink"], surf_alt), 4.5, f"{pid} {mode_name} ink vs surfaceAlt")
                for stop in m["foil"]:
                    self.assertGreaterEqual(_contrast_ratio(stop, surf), 4.5, f"{pid} {mode_name} foil {stop}")

    def test_demo_palette_dom_and_non_destructive_switching(self):
        app_js = DEMO_DIR / "app.js"
        html = (DEMO_DIR / "index.html").read_text(encoding="utf-8")
        self.assertIn('id="paletteSelect"', html)
        self.assertIn('id="paletteSwatches"', html)

        subprocess.run(["node", "--check", str(app_js)], check=True)
        harness = ROOT / "tests" / "color_palette_harness.mjs"
        res = subprocess.run(
            ["node", "--test", str(harness)],
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        self.assertEqual(res.returncode, 0, msg=f"Node palette test failed:\n{res.stdout}\n{res.stderr}")


if __name__ == "__main__":
    unittest.main()

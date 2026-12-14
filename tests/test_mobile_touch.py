import ast
import json
import re
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class MobileTouchSkillTests(unittest.TestCase):
    def test_progressive_disclosure_docs(self):
        skill_md = (ROOT / "SKILL.md").read_text(encoding="utf-8")
        ref_md = (ROOT / "references" / "mobile-touch-animations.md").read_text(encoding="utf-8")
        checklist_md = (ROOT / "references" / "checklist.md").read_text(encoding="utf-8")

        self.assertIn("references/mobile-touch-animations.md", skill_md)
        self.assertIn("mobileTouch == false", skill_md)
        self.assertIn("--touch-press-duration", ref_md)
        self.assertIn("prefers-reduced-motion: reduce", ref_md)
        self.assertIn("http://cmbelem.vercel.app/", ref_md)
        self.assertIn("@media (hover: hover) and (pointer: fine)", checklist_md)

    def test_cami_sync_syntax_and_active_refs(self):
        sync_py = ROOT / "scripts" / "cami_sync.py"
        ast.parse(sync_py.read_text(encoding="utf-8"))

        res_default = subprocess.run(
            [sys.executable, str(sync_py), "list-active-refs", "--decisions-json", '{"pixSupport": false, "sfx": "none"}'],
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=True,
        )
        data_default = json.loads(res_default.stdout)
        self.assertIn("references/mobile-touch-animations.md", data_default["activeReferences"])

        res_disabled = subprocess.run(
            [sys.executable, str(sync_py), "list-active-refs", "--decisions-json", '{"mobileTouch": false}'],
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=True,
        )
        data_disabled = json.loads(res_disabled.stdout)
        self.assertIn("references/mobile-touch-animations.md", data_disabled["skippedInactiveModules"])

    def test_xp_demo_css_contracts(self):
        css = (ROOT / "demo" / "xp-visual-progression" / "styles.css").read_text(encoding="utf-8")
        html = (ROOT / "demo" / "xp-visual-progression" / "index.html").read_text(encoding="utf-8")

        # Light-first + Dark mode + rounded tokens + footer signature
        self.assertIn('data-theme="light"', html)
        self.assertIn('[data-theme="dark"]', css)
        self.assertIn("--radius-card: 24px", css)
        self.assertIn("--radius-pill: 9999px", css)

        # Touch tokens & mobile-friendly durations
        for token in (
            "--touch-press-duration: 95ms",
            "--touch-release-duration: 180ms",
            "--touch-ripple-duration: 280ms",
            "--touch-target-min: 44px",
        ):
            self.assertIn(token, css)

        # Hover isolation & gesture hygiene
        self.assertIn("@media (hover: hover) and (pointer: fine)", css)
        self.assertIn("@media (hover: none) and (pointer: coarse)", css)
        self.assertIn("touch-action: manipulation", css)
        self.assertIn("touch-action: pan-x", css)
        self.assertIn(".camis-touch-ripple", css)
        self.assertIn(".is-touch-pressed", css)
        self.assertIn(".is-touch-glow", css)

        # Reduced-motion non-animated fallback & mystery-card 3D flip preserved
        reduced_block = css.split("@media (prefers-reduced-motion: reduce)")[-1]
        self.assertIn(".camis-touch-ripple", reduced_block)
        self.assertIn("outline: 2.5px solid var(--accent)", reduced_block)
        self.assertIn(".mystery-card.is-flipped .mystery-card-inner", reduced_block)
        self.assertIn("rotateY(180deg)", reduced_block)

        # Ensure no raw layout-shifting properties inside pressed rules
        pressed_blocks = re.findall(r":is\(:active,\s*\.is-touch-pressed\)[^\{]*\{([^\}]*)\}", css)
        self.assertTrue(len(pressed_blocks) >= 2)
        for block in pressed_blocks:
            for prop in ("width:", "height:", "padding:", "margin:", "font-size:"):
                self.assertNotIn(prop, block)

    def test_ethical_monetization_demo_contracts(self):
        html = (ROOT / "demo" / "ethical-monetization" / "index.html").read_text(encoding="utf-8")
        self.assertIn('data-theme="light"', html)
        self.assertIn("[data-theme=dark]", html)
        self.assertIn("http://cmbelem.vercel.app/", html)
        self.assertIn("--touch-press-duration:95ms", html)
        self.assertIn("@media (hover:hover) and (pointer:fine)", html)
        self.assertIn("touch-action:manipulation", html)
        self.assertIn("@media (prefers-reduced-motion:reduce)", html)
        self.assertIn("camis-touch-ripple", html)

    def test_js_syntax_and_node_dom_harness(self):
        app_js = ROOT / "demo" / "xp-visual-progression" / "app.js"
        subprocess.run(["node", "--check", str(app_js)], check=True)

        harness = ROOT / "tests" / "mobile_touch_dom_harness.mjs"
        res = subprocess.run(
            ["node", "--test", str(harness)],
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        self.assertEqual(res.returncode, 0, msg=f"Node test failed:\n{res.stdout}\n{res.stderr}")


if __name__ == "__main__":
    unittest.main()

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SYNC_PY = ROOT / "scripts" / "cami_sync.py"
DEMO_DIR = ROOT / "demo" / "xp-visual-progression"


class MotionFxSkillTests(unittest.TestCase):
    def test_hybrid_architecture_docs_and_subagent(self):
        ref_md = (ROOT / "references" / "motion-and-fx.md").read_text(encoding="utf-8")
        motion_skill = (ROOT / "skills" / "cami-motion" / "SKILL.md").read_text(encoding="utf-8")
        auditor_md = (ROOT / "agents" / "cami-motion-auditor.md").read_text(encoding="utf-8")
        skill_md = (ROOT / "SKILL.md").read_text(encoding="utf-8")
        readme_md = (ROOT / "README.md").read_text(encoding="utf-8")
        checklist_md = (ROOT / "references" / "checklist.md").read_text(encoding="utf-8")
        plugin = json.loads((ROOT / "plugin.json").read_text(encoding="utf-8"))

        self.assertLessEqual(len(motion_skill.splitlines()), 110)
        self.assertIn("name: cami-motion", motion_skill)
        self.assertIn("references/motion-and-fx.md", motion_skill)

        self.assertIn("name: cami-motion-auditor", auditor_md)
        self.assertIn("subagent: true", auditor_md)
        self.assertIn("mainAgent: false", auditor_md)

        for expected in (
            "linear(",
            "useGSAP",
            "LazyMotion",
            "IntersectionObserver",
            "visibilitychange",
            "prefers-reduced-motion: reduce",
            "http://cmbelem.vercel.app/",
        ):
            self.assertIn(expected, ref_md)

        self.assertIn("references/motion-and-fx.md", skill_md)
        self.assertIn("agents/cami-motion-auditor.md", skill_md)
        self.assertIn("Arquitetura Híbrida", readme_md)
        self.assertIn("cami-motion-auditor", readme_md)
        self.assertIn("/cami-motion", plugin["description"])
        self.assertIn("IntersectionObserver", checklist_md)

    def test_cami_sync_motion_and_static_audit(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            (tmp_path / "package.json").write_text(
                json.dumps(
                    {
                        "dependencies": {
                            "next": "^15.0.0",
                            "react": "^19.0.0",
                            "gsap": "^3.12.0",
                            "framer-motion": "^12.0.0",
                        }
                    }
                ),
                encoding="utf-8",
            )
            src_dir = tmp_path / "src"
            src_dir.mkdir()
            (src_dir / "bad.css").write_text(
                ".card { will-change: transform; transition: width 0.3s ease; }\n",
                encoding="utf-8",
            )
            (src_dir / "Hero.tsx").write_text(
                "import gsap from 'gsap';\nexport function Hero() { gsap.to('.box', { x: 10 }); return <div />; }\n",
                encoding="utf-8",
            )

            res = subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "motion",
                    "--project-root",
                    str(tmp_path),
                    "--audit",
                    "--decisions-json",
                    json.dumps({"theme": "roblox-crimson"}),
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )
            data = json.loads(res.stdout)
            self.assertEqual(data["subcommand"], "motion")
            self.assertEqual(data["detectedStack"], "nextjs")
            self.assertEqual(data["themePhysics"]["curve"], "bouncy")
            self.assertIn("references/motion-and-fx.md", data["activeMotionReferences"])

            audit = data["motionAudit"]
            self.assertTrue(audit["conflictingAnimationEngines"])
            self.assertTrue(audit["needsMotionAttention"])
            self.assertIn("src/bad.css", audit["layoutThrashingAnimations"])
            self.assertIn("src/bad.css", audit["permanentWillChange"])
            self.assertIn("src/bad.css", audit["missingReducedMotionCss"])
            self.assertIn("src/Hero.tsx", audit["unscopedGsapInReact"])

            # Test mark-synced --keep-commit --scope motion
            subprocess.run(
                [
                    sys.executable,
                    str(SYNC_PY),
                    "save-manifest",
                    "--project-root",
                    str(tmp_path),
                    "--json",
                    json.dumps({"decisions": {"theme": "unity-dark-blue"}, "mappedFiles": {}}),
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
                    "motion",
                    "--set-decision",
                    'motionProfile="expressive"',
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=True,
            )
            manifest = json.loads((tmp_path / ".agents" / "cami-brand.json").read_text(encoding="utf-8"))
            self.assertEqual(manifest["decisions"]["motionProfile"], "expressive")
            self.assertIn("motionUpdatedAt", manifest)

    def test_demo_tech_tab_motion_tokens_and_i18n_parity(self):
        html = (DEMO_DIR / "index.html").read_text(encoding="utf-8")
        css = (DEMO_DIR / "styles.css").read_text(encoding="utf-8")
        app_js_path = DEMO_DIR / "app.js"
        app_js = app_js_path.read_text(encoding="utf-8")

        for dom_id in (
            "viewTabPlayground",
            "viewTabTech",
            "viewPanelPlayground",
            "viewPanelTech",
            "techArchCard",
            "techMotionLabCard",
            "techStackFpsCard",
            "runSpringCompareBtn",
            "runStaggerDemoBtn",
            "simReducedMotionBtn",
        ):
            self.assertIn(f'id="{dom_id}"', html)

        for css_token in (
            "--motion-spring-snappy: linear(",
            "--motion-spring-bouncy: linear(",
            "--motion-spring-gentle: linear(",
            "--motion-spring-brand:",
            "is-offscreen-paused",
            "is-page-hidden",
        ):
            self.assertIn(css_token, css)

        self.assertIn("visibilitychange", app_js)
        self.assertIn("IntersectionObserver", app_js)
        self.assertIn("startViewTransition", app_js)

        subprocess.run(["node", "--check", str(app_js_path)], check=True)

        # Verify exact 1:1 I18N.pt vs I18N.en key parity
        parity_script = (
            "const fs = require('fs'); const vm = require('vm');"
            f"const src = fs.readFileSync({json.dumps(str(app_js_path))}, 'utf8');"
            "const m = src.match(/const I18N = (\\{[\\s\\S]*?\\n  \\});/);"
            "if (!m) throw new Error('I18N not found');"
            "const s = {}; vm.runInNewContext('this.I18N = ' + m[1], s);"
            "const ptKeys = Object.keys(s.I18N.pt).sort();"
            "const enKeys = Object.keys(s.I18N.en).sort();"
            "const missingInEn = ptKeys.filter((k) => !s.I18N.en.hasOwnProperty(k));"
            "const missingInPt = enKeys.filter((k) => !s.I18N.pt.hasOwnProperty(k));"
            "console.log(JSON.stringify({ missingInEn, missingInPt, count: ptKeys.length }));"
        )
        res = subprocess.run(
            ["node", "-e", parity_script],
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=True,
        )
        parity = json.loads(res.stdout)
        self.assertEqual(parity["missingInEn"], [])
        self.assertEqual(parity["missingInPt"], [])
        self.assertGreater(parity["count"], 100)


if __name__ == "__main__":
    unittest.main()

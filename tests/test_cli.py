"""Exercise the shell entry points without downloading or running the voice model."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest


REPO = Path(__file__).resolve().parents[1]


class VoiceCliTest(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.work = Path(directory.name)
        package = self.work / "TTS"
        package.mkdir()
        (package / "__init__.py").touch()
        (package / "api.py").write_text(
            "import json, pathlib\n"
            "class TTS:\n"
            "    def __init__(self, *args, **kwargs): pass\n"
            "    def tts_to_file(self, **kwargs):\n"
            "        pathlib.Path(kwargs['file_path']).write_text(json.dumps(kwargs))\n"
        )
        # Keep macOS tests silent when the easy wrapper tries to play its output.
        player = self.work / "afplay"
        player.write_text("#!/bin/sh\nexit 0\n")
        player.chmod(0o755)
        self.env = dict(os.environ, PYTHONPATH=str(self.work), VIRTUAL_ENV=str(self.work),
                        PATH=str(self.work) + os.pathsep + os.environ["PATH"])

    def run_cli(self, name, *args):
        return subprocess.run([str(REPO / name), *args], cwd=self.work, env=self.env,
                              capture_output=True, text=True)

    def test_easy_accepts_explicit_reference_without_optional_sample(self):
        reference = "reader's reference.wav"
        (self.work / reference).touch()
        text = "Here's the first line.\nAnd the second."
        result = self.run_cli("easy_clone.sh", reference, text)
        self.assertEqual(result.returncode, 0, result.stderr)
        output, = (self.work / "output").glob("clone_*.wav")
        payload = json.loads(output.read_text())
        self.assertEqual(payload["speaker_wav"], reference)
        self.assertEqual(payload["text"], text)

    def test_easy_uses_optional_sample_when_called_without_arguments(self):
        sample = self.work / "data/example_audio/test.wav"
        sample.parent.mkdir(parents=True)
        sample.touch()
        result = self.run_cli("easy_clone.sh")
        self.assertEqual(result.returncode, 0, result.stderr)
        output, = (self.work / "output").glob("clone_*.wav")
        self.assertEqual(json.loads(output.read_text())["speaker_wav"], "data/example_audio/test.wav")

    def test_advanced_preserves_output_path(self):
        reference = "voice.wav"
        (self.work / reference).touch()
        output = "reader's files/out.wav"
        result = self.run_cli("clone_with_xtts.sh", reference, "Test", output)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads((self.work / output).read_text())["file_path"], output)

    def test_missing_reference_reports_path(self):
        result = self.run_cli("easy_clone.sh", "missing.wav")
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("missing.wav", result.stdout + result.stderr)
        self.assertFalse((self.work / "output").exists())


if __name__ == "__main__":
    unittest.main()

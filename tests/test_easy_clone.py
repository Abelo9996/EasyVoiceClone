"""Exercise the real shell entry point without downloading a voice model."""
from pathlib import Path
import json
import os
import subprocess
import sys
import tempfile
import unittest
import wave


SCRIPT = Path(__file__).resolve().parents[1] / "easy_clone.sh"


class CliReferenceTest(unittest.TestCase):
    def test_explicit_audio_and_text(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "venv/bin").mkdir(parents=True)
            (root / "venv/bin/python").symlink_to(sys.executable)
            (root / "TTS").mkdir()
            (root / "TTS/__init__.py").touch()
            (root / "TTS/api.py").write_text(
                "import json, shutil\n"
                "from pathlib import Path\n"
                "class TTS:\n"
                "    def __init__(self, *args, **kwargs): pass\n"
                "    def tts_to_file(self, **kwargs):\n"
                "        Path('request.json').write_text(json.dumps(kwargs))\n"
                "        shutil.copyfile(kwargs['speaker_wav'], kwargs['file_path'])\n"
            )
            audio = "speaker's fixture.wav"
            with wave.open(str(root / audio), "wb") as wav:
                wav.setparams((1, 2, 16000, 0, "NONE", "not compressed"))
                wav.writeframes(bytes(32000))
            text = "It's a synthetic fixture."
            args = ["bash", str(SCRIPT), audio, text]
            subprocess.run(args, cwd=root, env={**os.environ, "PYTHONPATH": str(root)},
                           check=True, capture_output=True)
            request = json.loads((root / "request.json").read_text())
            self.assertEqual((request["speaker_wav"], request["text"]), (audio, text))
            self.assertEqual((root / request["file_path"]).read_bytes(), (root / audio).read_bytes())

    def test_missing_reference(self):
        with tempfile.TemporaryDirectory() as directory:
            result = subprocess.run(["bash", str(SCRIPT), "absent.wav"], cwd=directory,
                                    capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("absent.wav", result.stderr)

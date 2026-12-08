#!/bin/bash
# Easiest Voice Cloning Script - Just run it!

set -e

echo "=========================================="
echo "🎙️  Easy Voice Cloning"
echo "=========================================="
echo ""

AUDIO=${1:-data/example_audio/test.wav}
TEXT=${2:-"Hello! This is a voice cloning test."}
if [ ! -f "$AUDIO" ]; then
    echo "Reference audio not found: $AUDIO" >&2
    echo "Usage: $0 <audio_file> [text]" >&2
    exit 1
fi
if [ ! -x venv/bin/python ]; then
    echo "Set up the CLI first: python3 -m venv venv && venv/bin/python -m pip install -r requirements.txt" >&2
    exit 1
fi

# Output file
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
OUTPUT="output/clone_${TIMESTAMP}.wav"

echo "🎤 Reference: $AUDIO"
echo "💬 Text: $TEXT"
echo "📁 Output: $OUTPUT"
echo ""
echo "⏳ Cloning voice (first run downloads ~1.9GB model)..."
echo ""

# Do the voice cloning
venv/bin/python - "$AUDIO" "$TEXT" "$OUTPUT" <<'PYTHON'
from TTS.api import TTS
import os
import sys

audio, text, output = sys.argv[1:]

os.makedirs('output', exist_ok=True)

# Load XTTS-v2
tts = TTS('tts_models/multilingual/multi-dataset/xtts_v2', progress_bar=True, gpu=False)

# Clone voice
tts.tts_to_file(
    text=text,
    speaker_wav=audio,
    language='en',
    file_path=output
)
PYTHON

if [ -f "$OUTPUT" ]; then
    echo ""
    echo "✅ Done!"
    SIZE=$(ls -lh "$OUTPUT" | awk '{print $5}')
    echo "📄 $OUTPUT ($SIZE)"
    echo ""
    if command -v afplay >/dev/null && [ -t 1 ]; then
        afplay "$OUTPUT"
    fi
else
    echo "❌ Failed to generate audio"
    exit 1
fi

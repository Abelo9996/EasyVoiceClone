#!/bin/bash
set -e

script_dir=$(cd "$(dirname "$0")" && pwd)
reference=${1:-data/example_audio/test.wav}
text=${2:-Hello! This is a voice cloning test.}
output="output/clone_$(date +%Y%m%d_%H%M%S).wav"

"$script_dir/clone_with_xtts.sh" "$reference" "$text" "$output"

if command -v afplay >/dev/null 2>&1; then
    afplay "$output" || echo "Playback unavailable. The audio is saved at $output." >&2
fi

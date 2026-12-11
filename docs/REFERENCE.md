# Local narration reference

[Back to the README](../README.md)

## ✨ Features

### Web Application
- 🎨 **Voice Designer** - Create entirely new, custom AI voices from text prompts (tone, accent, age, style)
- 🌐 **Multi-Language Translation** - Translate text into 100+ languages before synthesis
- 📊 **Real-Time Progress Tracking** - Visual progress bars for all operations
- 📜 **Persistent History** - Conversation history survives page refreshes and tab switches
- 💬 **Chat-Style Interface** - Intuitive chat UI for synthesis and PDF processing
- 📤 **Voice Management** - Upload, organize, and manage multiple voice profiles
- ⚡ **Batch Processing** - Generate multiple audio files at once (merged single/batch mode)
- 📚 **PDF Reader** - Convert entire books/documents to audiobooks with smart chunking
- 🎵 **Instant Playback** - Listen to generated audio immediately
- 💾 **Easy Downloads** - Download individual or batch files
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile

### Command Line
- 🎤 **Instant Voice Cloning** - No training, just provide 10-30 seconds of audio
- 🌍 **Multilingual Support** - Works with multiple languages
- 🔊 **High Quality** - Natural-sounding voice synthesis
- 💻 **Simple API** - One command to clone any voice
- 🆓 **100% Free & Open Source** - MIT licensed

---


## 🎯 Use Cases

- 📖 **Create Audiobooks** - Convert PDFs to audiobooks in your own voice
- 🎓 **Educational Content** - Generate study materials with custom narration
- 🎮 **Game Development** - Create character voices for indie games
- 🎬 **Content Creation** - Generate voiceovers for videos and podcasts
- 🌍 **Accessibility** - Help visually impaired users with custom narration
- 🗣️ **Language Learning** - Practice with texts in your target language
- 🎭 **Voice Acting** - Prototype and test character voices quickly
- 📺 **Prototyping** - Quick voiceover demos for presentations

---


## 🚀 Usage

### Web Application

```bash
cd app
./start.sh  # Starts both backend and frontend
```

Then open **http://localhost:3000** in your browser!

**Features:**

#### 🎤 Voice Management
- Drag & drop voice sample upload
- Support for WAV, MP3, FLAC, OGG formats
- Organize multiple voice profiles
- Preview and delete voices

#### 🎵 Single Synthesis
- Generate audio from any text
- Real-time voice selection
- 16+ language support
- Instant browser playback
- One-click download

#### 📦 Batch Processing
- Process multiple texts at once
- Progress tracking per text
- Bulk download all files
- Success/failure indicators

#### 📚 PDF to Audiobook (NEW!)
- Upload any PDF document
- Smart text chunking (sentence or paragraph-based)
- Configurable chunk sizes (200-1000 chars)
- Selective chunk processing
- Convert entire books to audio
- Perfect for creating personal audiobooks

**Manual Start (without tmux):**
```bash
# Terminal 1 - Backend
cd app/backend
source venv/bin/activate
python server.py

# Terminal 2 - Frontend
cd app/frontend
npm start
```

See the [web setup instructions](../README.md#step-5a-setup-web-application) for the backend and frontend setup.

### Command Line - Basic Usage

```bash
# Activate virtual environment
source venv/bin/activate

# Clone a voice
./easy_clone.sh path/to/audio.wav "Text to speak in the cloned voice"
```

### Command Line - Advanced Usage

```bash
# Use clone_with_xtts.sh for more control
./clone_with_xtts.sh input.wav "Custom text" output/custom_name.wav

# Python API
python3 -c "
from TTS.api import TTS
tts = TTS('tts_models/multilingual/multi-dataset/xtts_v2', gpu=False)
tts.tts_to_file(
    text='Your text here',
    speaker_wav='path/to/audio.wav',
    language='en',
    file_path='output.wav'
)
"
```

### Multiple Languages

```bash
# Supported: en, es, fr, de, it, pt, pl, tr, ru, nl, cs, ar, zh-cn, ja, ko, hu
./clone_with_xtts.sh audio.wav "Bonjour le monde" output.wav
```

---


## 📖 How It Works

1. **Provide Reference Audio** - 10-30 seconds of clean audio from the target voice
2. **XTTS-v2 Analysis** - The model analyzes voice characteristics (pitch, tone, accent)
3. **Text Synthesis** - Generates speech in the cloned voice with your custom text
4. **Output** - High-quality audio file ready to use

**Under the hood:** Easy Voice Clone uses Coqui XTTS-v2, a state-of-the-art neural TTS model with zero-shot voice cloning capabilities. No training or fine-tuning required!

---


## 💡 Tips for Best Results

### Audio Quality
- ✅ Use clear, high-quality audio (no background noise)
- ✅ Single speaker only
- ✅ 10-30 seconds of audio is ideal
- ✅ Normal speaking pace and volume
- ✅ WAV format recommended (MP3/FLAC also work)

### Text Generation
- ✅ Natural sentence structure works best
- ✅ Proper punctuation improves prosody
- ✅ Avoid very long sentences (split them up)
- ✅ Test with different texts for variety

---


## 📁 Project Structure

```
EasyVoiceClone/
├── easy_clone.sh           # Main script (simplest usage)
├── clone_with_xtts.sh      # Advanced script (more options)
├── requirements.txt        # Python dependencies
├── data/                   # Input audio files
├── output/                 # Generated audio files
└── models/                 # Downloaded models cache
```

---


## 🎯 Examples

### Example 1: Quick Test

Use a recording of your own voice or one you have explicit permission to use.

```bash
./easy_clone.sh "path/to/my recording.wav" "This is a test"
```

### Example 2: Custom Output
```bash
./clone_with_xtts.sh my_voice.wav "Welcome to my podcast!" output/intro.wav
```

### Example 3: Batch Processing
```bash
# Clone multiple texts with same voice
for text in "Hello" "Goodbye" "Thank you"; do
    ./easy_clone.sh voice.wav "$text"
done
```

### Example 4: Different Languages
```bash
# English
./easy_clone.sh voice.wav "Hello world"

# Spanish
./easy_clone.sh voice.wav "Hola mundo"

# French
./easy_clone.sh voice.wav "Bonjour le monde"
```

---


<a id="-configuration"></a>

## ⚙️ Configuration

### GPU Acceleration

To enable GPU (if available), edit the scripts and change:

```python
tts = TTS('...', gpu=False)
# To:
tts = TTS('...', gpu=True)
```

---


## 🔧 Troubleshooting

### First run is slow?
**Normal!** The first run downloads the XTTS-v2 model (~1.9GB). Subsequent runs are fast.

### Audio sounds robotic?
- Check reference audio quality
- Use 15-30 seconds of reference audio (not too short)
- Ensure single speaker with no background noise

### Installation errors?
```bash
# Reinstall in clean environment
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

### Model download fails?
- Check internet connection
- Restart the script (downloads resume automatically)
- Models are cached in `~/.local/share/tts/`

---


## 📊 Performance

| Metric | Value |
|--------|-------|
| Model Size | 1.9 GB (one-time download) |
| First Run | ~2-3 minutes (model download) |
| Subsequent Runs | ~5-10 seconds per sentence |
| Audio Quality | 22kHz, 16-bit WAV |
| Languages | 16+ languages supported |

---

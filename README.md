# EasyVoiceClone

Local narration app for text and PDFs. Use your own voice recording to read a passage or create an audiobook from the web app or Python CLI.

![The voice manager lists Studio sample, Narration sample and Practice sample, each with its language and a delete control.](app/voice-manager-preview.png)

## 🎨 Two Ways to Use

### 1️⃣ Web Application (NEW!)

The preview shows three synthetic profiles. In **Manage Voices**, add a recording you have permission to use and give the profile a name. That name appears in the voice picker when you read a passage or a PDF.

To open the app locally:

```bash
cd app && ./setup.sh && ./start.sh
```

Then open **http://localhost:3000** in your browser!

### 2️⃣ Command Line
Quick and simple - perfect for scripts and automation.

```bash
./easy_clone.sh your_audio.wav "Your text here"
```

---

## ✨ Features

[✨ Features in the reference](docs/REFERENCE.md#-features).

<a id="web-application"></a>
[Web Application](docs/REFERENCE.md#web-application)

<a id="command-line"></a>
[Command Line](docs/REFERENCE.md#command-line)

## 🎬 Quick Start

### Command Line (30 seconds)
```bash
git clone https://github.com/Abelo9996/EasyVoiceClone.git
cd EasyVoiceClone
./easy_clone.sh your_audio.wav "Hello! This is your cloned voice speaking."
```

### Web Application (2 minutes)
```bash
git clone https://github.com/Abelo9996/EasyVoiceClone.git
cd EasyVoiceClone/app
./setup.sh
./start.sh
# Open http://localhost:3000
```

---

## 🎯 Use Cases

[🎯 Use Cases in the reference](docs/REFERENCE.md#-use-cases).

## 📦 Installation

### Prerequisites

- Python 3.11 (tested with the CLI and web backend). For the web setup script, check that `python3 --version` reports 3.11.
- ffmpeg (for audio processing)
- espeak-ng (for phoneme processing)

### Step 1: Install System Dependencies

**macOS:**
```bash
brew install ffmpeg espeak-ng
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install ffmpeg espeak-ng
```

**Windows:**
- Download [ffmpeg](https://ffmpeg.org/download.html) and add to PATH
- Download [espeak-ng](https://github.com/espeak-ng/espeak-ng/releases) and add to PATH

### Step 2: Install Node.js (for Web App)

**macOS:**
```bash
brew install node
```

**Ubuntu/Debian:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**Windows:**
- Download from [nodejs.org](https://nodejs.org/)

### Step 4: Clone Repository

```bash
git clone https://github.com/Abelo9996/EasyVoiceClone.git
cd EasyVoiceClone
```

### Step 5A: Setup Web Application

```bash
cd app
./setup.sh  # Installs both backend and frontend dependencies
```

### Step 5B: Setup Command Line Only

```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # macOS/Linux
# OR
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Make scripts executable (macOS/Linux)
chmod +x easy_clone.sh clone_with_xtts.sh
```

---

## 🚀 Usage

[🚀 Usage in the reference](docs/REFERENCE.md#-usage).

<a id="web-application-1"></a>
[Web Application](docs/REFERENCE.md#web-application-1)

<a id="-voice-management"></a>
[🎤 Voice Management](docs/REFERENCE.md#-voice-management)

<a id="-single-synthesis"></a>
[🎵 Single Synthesis](docs/REFERENCE.md#-single-synthesis)

<a id="-batch-processing"></a>
[📦 Batch Processing](docs/REFERENCE.md#-batch-processing)

<a id="-pdf-to-audiobook-new"></a>
[📚 PDF to Audiobook (NEW!)](docs/REFERENCE.md#-pdf-to-audiobook-new)

<a id="command-line---basic-usage"></a>
[Command Line - Basic Usage](docs/REFERENCE.md#command-line---basic-usage)

<a id="command-line---advanced-usage"></a>
[Command Line - Advanced Usage](docs/REFERENCE.md#command-line---advanced-usage)

<a id="multiple-languages"></a>
[Multiple Languages](docs/REFERENCE.md#multiple-languages)

## 📖 How It Works

[📖 How It Works in the reference](docs/REFERENCE.md#-how-it-works).

## 💡 Tips for Best Results

[💡 Tips for Best Results in the reference](docs/REFERENCE.md#-tips-for-best-results).

<a id="audio-quality"></a>
[Audio Quality](docs/REFERENCE.md#audio-quality)

<a id="text-generation"></a>
[Text Generation](docs/REFERENCE.md#text-generation)

## 📁 Project Structure

[📁 Project Structure in the reference](docs/REFERENCE.md#-project-structure).

## 🎯 Examples

[🎯 Examples in the reference](docs/REFERENCE.md#-examples).

<a id="example-1-quick-test"></a>
[Example 1: Quick Test](docs/REFERENCE.md#example-1-quick-test)

<a id="example-2-custom-output"></a>
[Example 2: Custom Output](docs/REFERENCE.md#example-2-custom-output)

<a id="example-3-batch-processing"></a>
[Example 3: Batch Processing](docs/REFERENCE.md#example-3-batch-processing)

<a id="example-4-different-languages"></a>
[Example 4: Different Languages](docs/REFERENCE.md#example-4-different-languages)

## ⚙️ Configuration

[⚙️ Configuration in the reference](docs/REFERENCE.md#-configuration).

<a id="gpu-acceleration"></a>
[GPU Acceleration](docs/REFERENCE.md#gpu-acceleration)

## 🔧 Troubleshooting

[🔧 Troubleshooting in the reference](docs/REFERENCE.md#-troubleshooting).

<a id="first-run-is-slow"></a>
[First run is slow?](docs/REFERENCE.md#first-run-is-slow)

<a id="audio-sounds-robotic"></a>
[Audio sounds robotic?](docs/REFERENCE.md#audio-sounds-robotic)

<a id="installation-errors"></a>
[Installation errors?](docs/REFERENCE.md#installation-errors)

<a id="model-download-fails"></a>
[Model download fails?](docs/REFERENCE.md#model-download-fails)

## 📊 Performance

[📊 Performance in the reference](docs/REFERENCE.md#-performance).

## ❓ FAQ

### How much audio do I need?
**10-30 seconds** of clear speech is ideal. Longer samples (up to 60 seconds) can improve quality.

### Does it work with any language?
Yes! Supports **16+ languages** including English, Spanish, French, German, Italian, Portuguese, Russian, Chinese, Japanese, and more.

### Do I need a GPU?
No, but it helps! Works fine on CPU, just takes a bit longer (5-10 seconds per sentence vs 1-2 seconds on GPU).

### Can I use this commercially?
The application source uses the [MIT License](LICENSE). The separately downloaded XTTS-v2 weights and their outputs are covered by the [Coqui Public Model License](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt), which limits use to non-commercial purposes under its published terms. Check your model licensing before using it commercially and obtain consent for each reference voice.

### How accurate is the voice clone?
Very accurate with good reference audio. Best results with:
- Clear, noise-free audio
- Single speaker
- Natural speaking pace
- 15-30 seconds duration

### Can I clone famous voices?
Technically possible, but **ethically questionable**. Always obtain consent before cloning someone's voice.

### What's the audio quality?
Output is 22kHz, 16-bit WAV files - suitable for most use cases including audiobooks and videos.

### How large is the download?
First run downloads ~1.9GB model (one-time). Subsequent runs use cached model.

---

## 🤝 Contributing

We love contributions! Here's how you can help:

### Ways to Contribute
- 🐛 **Report bugs** - Open an issue with reproduction steps
- 💡 **Suggest features** - Open a [GitHub issue](https://github.com/Abelo9996/EasyVoiceClone/issues)
- 📝 **Improve docs** - Fix typos, add examples, clarify instructions
- 🔧 **Submit PRs** - Fix bugs or add features
- ⭐ **Star the repo** - Help others discover the project
- 📢 **Share** - Tell others about Easy Voice Clone

### Development Setup

Follow the [contributor guide](CONTRIBUTING.md) to run the CLI checks, build the web interface and open a pull request.

### Code Style
- Python: Follow PEP 8
- JavaScript: Use Prettier/ESLint
- Comments: Write clear, helpful comments
- Tests: Add tests for new features

---

## 📚 Documentation

- [Installation](#-installation)
- [Usage and examples](#-usage)
- [Contributor guide](CONTRIBUTING.md)
- [Project history](https://github.com/Abelo9996/EasyVoiceClone/commits/main/)
- [License](LICENSE)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### Important Notes
- ✅ Free for personal and commercial use
- ✅ Modify and distribute freely
- ⚠️ **Ethical use required** - Do not use for impersonation, fraud, or illegal activities
- ⚠️ Always obtain consent before cloning someone's voice

---

## 🙏 Acknowledgments

- [Coqui TTS](https://github.com/coqui-ai/TTS) - The amazing TTS library powering this project
- [XTTS-v2](https://arxiv.org/abs/2406.04904) - State-of-the-art voice cloning model
- [OpenAI Whisper](https://github.com/openai/whisper) - Automatic transcription support

---

## ⭐ Star History

If you find this project useful, please consider giving it a star! ⭐

---

## 📞 Support

- 🐛 **Bug Reports:** [GitHub Issues](https://github.com/Abelo9996/EasyVoiceClone/issues)
- 💡 [Feature requests](https://github.com/Abelo9996/EasyVoiceClone/issues/new)

---

**Made with ❤️ by [Abel Yagubyan](https://github.com/Abelo9996)**

*Clone responsibly. Use ethically.* 🎤

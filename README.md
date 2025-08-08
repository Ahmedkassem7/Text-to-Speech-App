# Text-to-Speech Application

A web-based Text-to-Speech application powered by ElevenLabs API and Flask. Convert text to high-quality speech with multiple voice options and adjustable speed settings.

## Features

- Convert text to speech using ElevenLabs AI voices
- Multiple voice options (Sarah, Mike, Emma, David, Lisa, Alex)
- Adjustable speech speed
- Web-based interface
- Audio file download capability
- Supports up to 5000 characters per conversion

## Prerequisites

- Python 3.7 or higher
- ElevenLabs API key

## Installation

1. **Clone or download the project**

   ```cmd
   cd e:\Xlrate\TextToSpeech
   ```

2. **Install Python dependencies**

   ```cmd
   pip install -r requirements.txt
   ```

3. **Set up ElevenLabs API key**

   Create a `.env` file in the project root directory:

   ```cmd
   echo. > .env
   ```

   Open the `.env` file and add your ElevenLabs API key:

   ```
   ELEVENLABS_API_KEY=your_api_key_here
   VOICE_ID=21m00Tcm4TlvDq8ikWAM
   ```

   **To get your ElevenLabs API key:**

   - Sign up at [ElevenLabs](https://elevenlabs.io/)
   - Go to your profile settings
   - Copy your API key

## Running the Application

1. **Start the Flask server**

   ```cmd
   python app.py
   ```

2. **Open your web browser**

   Navigate to: `http://127.0.0.1:5000` or `http://localhost:5000`

3. **Use the application**
   - Enter text in the text area (max 5000 characters)
   - Select a voice from the dropdown
   - Adjust speed if needed
   - Click "Generate Audio"
   - Play or download the generated audio file

## Available Voices

- **Sarah** - Professional Female
- **Mike** - Professional Male
- **Emma** - Warm Female
- **David** - Deep Male
- **Lisa** - Energetic Female
- **Alex** - Friendly Male

## Project Structure

```
TextToSpeech/
├── app.py              # Main Flask application
├── requirements.txt    # Python dependencies
├── README.md          # This file
├── .env               # Environment variables (create this)
├── static/
│   ├── main.js        # Frontend JavaScript
│   ├── style.css      # Styling
│   └── audio/         # Generated audio files
└── templates/
    └── index.html     # Web interface
```

## Dependencies

- **Flask** - Web framework
- **requests** - HTTP library for API calls
- **python-dotenv** - Environment variable management
- **Werkzeug** - WSGI utility library

## API Limits

- Text limit: 5000 characters per request
- ElevenLabs free tier: 10,000 characters per month
- Audio format: MP3

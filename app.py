from flask import Flask, render_template, request, jsonify
import requests
import os
import uuid
import datetime
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)

# Configuration
ELEVENLABS_API_KEY = os.getenv("ELEVENLABS_API_KEY")
VOICE_ID = os.getenv("VOICE_ID", "21m00Tcm4TlvDq8ikWAM")
AUDIO_FOLDER = 'static/audio'

# Create directories if they don't exist
os.makedirs(AUDIO_FOLDER, exist_ok=True)

# Voice options for ElevenLabs
VOICE_OPTIONS = {
    "21m00Tcm4TlvDq8ikWAM": {"name": "Sarah", "description": "Professional Female"},
    "AZnzlk1XvdvUeBnXmlld": {"name": "Mike", "description": "Professional Male"},
    "EXAVITQu4vr4xnSDxMaL": {"name": "Emma", "description": "Warm Female"},
    "ErXwobaYiN019PkySvjV": {"name": "David", "description": "Deep Male"},
    "MF3mGyEYCl7XYWbV9V6O": {"name": "Lisa", "description": "Energetic Female"},
    "TxGEqnHWrfWFTfGW9XjX": {"name": "Alex", "description": "Friendly Male"}
}

@app.route("/")
def index():
    return render_template("index.html", voices=VOICE_OPTIONS)

@app.route("/generate-audio", methods=["POST"])
def generate_audio():
    if not ELEVENLABS_API_KEY:
        return jsonify({"error": "ElevenLabs API key not found. Please configure your API key."}), 500

    data = request.json
    text_to_convert = data.get("text")
    voice_id = data.get("voice", VOICE_ID)
    speed = float(data.get("speed", 1.0))
    
    if not text_to_convert:
        return jsonify({"error": "No text provided."}), 400

    # Validate text length (ElevenLabs limit)
    if len(text_to_convert) > 5000:
        return jsonify({"error": "Text is too long. Maximum 5000 characters allowed."}), 400

    # Validate voice
    if voice_id not in VOICE_OPTIONS:
        voice_id = VOICE_ID

    # Convert speed to ElevenLabs stability (inverse relationship)
    stability = max(0.1, min(0.9, 1.0 - (speed - 0.5) * 0.4))
    similarity_boost = 0.75

    headers = {
        "Content-Type": "application/json",
        "xi-api-key": ELEVENLABS_API_KEY,
    }

    request_data = {
        "text": text_to_convert,
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": stability,
            "similarity_boost": similarity_boost,
            "style": 0.0,
            "use_speaker_boost": True
        }
    }

    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}"

    try:
        response = requests.post(url, headers=headers, json=request_data)
        response.raise_for_status()

        # Generate unique filename
        file_id = str(uuid.uuid4())
        timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
        audio_filename = f"blog_audio_{timestamp}_{file_id}.mp3"
        audio_file_path = os.path.join(AUDIO_FOLDER, audio_filename)
        
        # Save audio file
        with open(audio_file_path, "wb") as f:
            f.write(response.content)

        return jsonify({
            "audio_url": f"/static/audio/{audio_filename}",
            "filename": audio_filename,
            "file_id": file_id
        })

    except requests.exceptions.RequestException as e:
        print(f"Error calling ElevenLabs API: {e}")
        if hasattr(e, 'response') and e.response is not None:
            try:
                error_data = e.response.json()
                error_message = error_data.get('detail', {}).get('message', 'Unknown API error')
                return jsonify({"error": f"ElevenLabs API Error: {error_message}"}), 500
            except:
                return jsonify({"error": f"ElevenLabs API Error: {e.response.text}"}), 500
        return jsonify({"error": "Failed to generate audio. Please check your ElevenLabs API key and try again."}), 500

if __name__ == "__main__":
    app.run(debug=True)

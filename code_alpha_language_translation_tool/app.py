from flask import Flask, render_template, request, jsonify
from translator import translate_language
import io
import os

app = Flask(__name__)

language_codes = {
    "English": "en",
    "Tamil": "ta",
    "Hindi": "hi",
    "Malayalam": "ml",
    "Telugu": "te",
    "Kannada": "kn",
    "French": "fr",
    "German": "de",
    "Spanish": "es",
    "Japanese": "ja",
    "Chinese": "zh-CN",
    "Arabic": "ar"
}

@app.route('/')
def index():
    return render_template('index.html', languages=list(language_codes.keys()))

@app.route('/api/translate', methods=['POST'])
def api_translate():
    try:
        data = request.json
        text = data.get('text', '').strip()
        source_lang = data.get('source_lang', 'English')
        target_lang = data.get('target_lang', 'English')
        
        if not text:
            return jsonify({'error': 'Please enter text'}), 400
        
        source_code = language_codes.get(source_lang, 'en')
        target_code = language_codes.get(target_lang, 'en')
        
        result = translate_language(text, source_code, target_code)
        
        return jsonify({'translated_text': result})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)

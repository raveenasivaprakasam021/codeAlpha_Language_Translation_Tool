# 🌍 AI Language Translator

A modern web-based application for translating text between 12 different languages with text-to-speech capabilities.

## Features

✨ **12 Language Support**
- English, Tamil, Hindi, Malayalam, Telugu, Kannada, French, German, Spanish, Japanese, Chinese, Arabic

🎯 **Core Functionality**
- **Instant Translation** - Real-time translation powered by Google Translate
- **Text-to-Speech** - Hear the translated text with natural pronunciation
- **Copy to Clipboard** - Easily copy translations with one click
- **Language Swap** - Quickly switch between source and target languages

💻 **Modern UI**
- Beautiful gradient design with smooth animations
- Fully responsive - works on desktop, tablet, and mobile
- Intuitive interface with clear action buttons
- Real-time feedback messages

## Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package manager)

### Setup Steps

1. **Clone or navigate to the project directory:**
   ```bash
   cd codealpha
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the Flask application:**
   ```bash
   python app.py
   ```

4. **Open your browser:**
   - Navigate to `http://localhost:5000`
   - The application will be ready to use!

## Usage

1. **Enter Text**: Type or paste the text you want to translate in the input area
2. **Select Languages**: 
   - Choose the source language (what you're translating from)
   - Choose the target language (what you're translating to)
3. **Translate**: Click the "Translate" button or press `Ctrl + Enter`
4. **Use Results**:
   - **Copy**: Click the copy button to copy translation to clipboard
   - **Speak**: Click the speak button to hear the translation
   - **Clear**: Clear input or output text as needed
   - **Swap**: Exchange source and target languages instantly

## Project Structure

```
codealpha/
├── app.py                    # Flask application server
├── main.py                   # Original tkinter GUI (reference)
├── translator.py             # Translation logic using Google Translate
├── text_to_speech.py         # Text-to-speech functionality
├── copy_text.py              # Clipboard operations
├── requirements.txt          # Python dependencies
├── templates/
│   └── index.html           # HTML template
└── static/
    ├── style.css            # Styling
    └── script.js            # Frontend JavaScript logic
```

## Technical Stack

- **Backend**: Flask (Python web framework)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Translation**: deep-translator library (Google Translate API)
- **Text-to-Speech**: pyttsx3 library
- **Styling**: Modern CSS with responsive design

## Dependencies

- `flask` - Web application framework
- `deep-translator` - Translation API
- `pyttsx3` - Text-to-speech engine

## Features Breakdown

### Translation Engine
- Powered by Google Translate via deep-translator
- Supports 12 different languages
- Error handling for translation failures

### Text-to-Speech
- Natural-sounding audio pronunciation
- Works with translated text
- Runs asynchronously to prevent UI blocking

### User Interface
- **Mobile Responsive**: Adapts to all screen sizes
- **Accessible**: Clear labels and intuitive controls
- **Animated**: Smooth transitions and loading states
- **Feedback**: Real-time success/error messages

## Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## Keyboard Shortcuts

- `Ctrl + Enter` - Translate text quickly
- `Tab` - Navigate between elements

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, modify the app.py file:
```python
if __name__ == '__main__':
    app.run(debug=True, port=5001)  # Change port number
```

### Import Errors
Ensure all dependencies are installed:
```bash
pip install -r requirements.txt
```

### Text-to-Speech Not Working
- Ensure your system has audio output configured
- Check that pyttsx3 is properly installed
- Try using a different language setting in your OS

## Future Enhancements

- [ ] Add file upload for bulk translation
- [ ] Support more languages
- [ ] Add translation history
- [ ] Implement user authentication
- [ ] Add offline translation capability
- [ ] Support for multiple text formats (PDF, DOCX, etc.)

## License

This project is open source and available for educational purposes.

## Credits

- Translation powered by Google Translate
- Text-to-speech by pyttsx3
- Built with Flask and modern web technologies

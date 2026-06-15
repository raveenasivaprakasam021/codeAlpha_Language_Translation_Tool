// DOM Elements
const inputText = document.getElementById('input-text');
const outputText = document.getElementById('output-text');
const sourceLangSelect = document.getElementById('source-lang');
const targetLangSelect = document.getElementById('target-lang');
const translateBtn = document.getElementById('translate-btn');
const copyBtn = document.getElementById('copy-btn');
const speakBtn = document.getElementById('speak-btn');
const swapBtn = document.getElementById('swap-btn');
const clearInputBtn = document.getElementById('clear-input');
const clearOutputBtn = document.getElementById('clear-output');
const messageDiv = document.getElementById('message');

// Event Listeners
translateBtn.addEventListener('click', handleTranslate);
copyBtn.addEventListener('click', handleCopy);
speakBtn.addEventListener('click', handleSpeak);
swapBtn.addEventListener('click', handleSwapLanguages);
clearInputBtn.addEventListener('click', () => {
    inputText.value = '';
    inputText.focus();
});
clearOutputBtn.addEventListener('click', () => {
    outputText.value = '';
});

// Enter key to translate
inputText.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        handleTranslate();
    }
});

// Show message function
function showMessage(text, type = 'success', duration = 3000) {
    messageDiv.textContent = text;
    messageDiv.className = `message show ${type}`;
    
    setTimeout(() => {
        messageDiv.classList.remove('show');
    }, duration);
}

// Translate handler
async function handleTranslate() {
    const text = inputText.value.trim();
    
    if (!text) {
        showMessage('Please enter text to translate', 'error');
        return;
    }

    const sourceLanguage = sourceLangSelect.value;
    const targetLanguage = targetLangSelect.value;

    if (sourceLanguage === targetLanguage) {
        showMessage('Please select different source and target languages', 'error');
        return;
    }

    // Show loading state
    translateBtn.disabled = true;
    translateBtn.innerHTML = '<span>Translating...</span>';
    outputText.value = '';

    try {
        const response = await fetch('/api/translate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                source_lang: sourceLanguage,
                target_lang: targetLanguage
            })
        });

        const data = await response.json();

        if (response.ok) {
            outputText.value = data.translated_text;
            showMessage('Translation successful!', 'success');
        } else {
            showMessage(data.error || 'Translation failed', 'error');
        }
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
    } finally {
        translateBtn.disabled = false;
        translateBtn.innerHTML = '<span>Translate</span>';
    }
}

// Copy handler
async function handleCopy() {
    const text = outputText.value.trim();
    
    if (!text) {
        showMessage('No text to copy', 'error');
        return;
    }

    try {
        // Try using the Web Clipboard API first
        if (navigator.clipboard) {
            await navigator.clipboard.writeText(text);
            showMessage('Copied to clipboard!', 'success');
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showMessage('Copied to clipboard!', 'success');
        }
    } catch (error) {
        showMessage('Failed to copy: ' + error.message, 'error');
    }
}

// Speak handler using Web Speech API
function handleSpeak() {
    const text = outputText.value.trim();
    
    if (!text) {
        showMessage('No text to speak', 'error');
        return;
    }

    // Check browser support
    const SpeechSynthesisUtterance = window.SpeechSynthesisUtterance || window.webkitSpeechSynthesisUtterance;
    const speechSynthesis = window.speechSynthesis;

    if (!SpeechSynthesisUtterance || !speechSynthesis) {
        showMessage('Text-to-speech is not supported in your browser', 'error');
        return;
    }

    // Cancel any ongoing speech
    speechSynthesis.cancel();

    // Create utterance
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Get target language
    const targetLang = targetLangSelect.value;
    const langCode = getLanguageCode(targetLang);
    utterance.lang = langCode;
    
    // Set voice properties
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Update button state
    speakBtn.disabled = true;
    speakBtn.textContent = '🔊 Speaking...';

    // Event handlers
    utterance.onstart = () => {
        showMessage('🔊 Playing audio...', 'success');
    };

    utterance.onend = () => {
        speakBtn.disabled = false;
        speakBtn.textContent = '🔊 Speak';
        showMessage('Audio playback finished', 'success', 2000);
    };

    utterance.onerror = (event) => {
        speakBtn.disabled = false;
        speakBtn.textContent = '🔊 Speak';
        showMessage(`Audio error: ${event.error}`, 'error');
    };

    // Speak
    speechSynthesis.speak(utterance);
}

// Helper function to get language code for Web Speech API
function getLanguageCode(language) {
    const langMap = {
        'English': 'en-US',
        'Tamil': 'ta-IN',
        'Hindi': 'hi-IN',
        'Malayalam': 'ml-IN',
        'Telugu': 'te-IN',
        'Kannada': 'kn-IN',
        'French': 'fr-FR',
        'German': 'de-DE',
        'Spanish': 'es-ES',
        'Japanese': 'ja-JP',
        'Chinese': 'zh-CN',
        'Arabic': 'ar-SA'
    };
    return langMap[language] || 'en-US';
}

// Swap languages handler
function handleSwapLanguages() {
    const temp = sourceLangSelect.value;
    sourceLangSelect.value = targetLangSelect.value;
    targetLangSelect.value = temp;

    // Also swap the text content
    const tempText = inputText.value;
    inputText.value = outputText.value;
    outputText.value = tempText;

    showMessage('Languages swapped!', 'success', 1500);
}

// Set focus to input on load
window.addEventListener('load', () => {
    inputText.focus();
});

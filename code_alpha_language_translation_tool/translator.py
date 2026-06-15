from deep_translator import GoogleTranslator


def translate_language(text, source_code, target_code):

    try:

        translated = GoogleTranslator(
            source=source_code,
            target=target_code
        ).translate(text)

        return translated

    except Exception as e:

        return f"Error: {e}"
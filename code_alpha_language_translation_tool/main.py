from tkinter import *
from tkinter import ttk
from tkinter import messagebox

from deep_translator import GoogleTranslator

from translator import translate_language

from text_to_speech import speak

from copy_text import copy_to_clipboard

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
languages = list(language_codes.keys())

window = Tk()

window.title("AI Language Translator")

window.geometry("900x650")

window.configure(bg="#f0f0f0")



def translate_text():

    text = input_box.get("1.0", END)

    if text.strip() == "":

        messagebox.showwarning(
            "Warning",
            "Please enter text"
        )

        return


    source = source_lang.get()

    target = target_lang.get()

    source_code = language_codes[source]

    target_code = language_codes[target]

    result = translate_language(
        text,
        source_code,
        target_code
    )

    output_box.delete("1.0", END)

    output_box.insert(
        END,
        result
    )


def copy_text():

    text = output_box.get("1.0", END)

    copy_to_clipboard(text)

    messagebox.showinfo(
        "Success",
        "Copied Successfully"
    )


def speak_text():

    text = output_box.get("1.0", END)

    speak(text)


title = Label(

    window,

    text="AI Language Translator",

    font=("Arial", 24, "bold"),

    bg="#f0f0f0"

)

title.pack(pady=20)


Label(

    window,

    text="Enter Text",

    font=("Arial", 14)

).pack()


input_box = Text(

    window,

    height=7,

    width=70,

    font=("Arial", 12)

)

input_box.pack()


frame = Frame(

    window,

    bg="#f0f0f0"

)

frame.pack(pady=20)


source_lang = StringVar()

target_lang = StringVar()


source_lang.set("English")

target_lang.set("Hindi")


Label(

    frame,

    text="Source Language"

).grid(row=0, column=0, padx=20)


source_menu = ttk.Combobox(

    frame,

    values=languages,

    textvariable=source_lang,

    width=25

)

source_menu.grid(row=1, column=0)


Label(

    frame,

    text="Target Language"

).grid(row=0, column=1, padx=20)


target_menu = ttk.Combobox(

    frame,

    values=languages,

    textvariable=target_lang,

    width=25

)

target_menu.grid(row=1, column=1)


Button(

    window,

    text="Translate",

    bg="green",

    fg="white",

    font=("Arial", 14),

    command=translate_text

).pack(pady=15)


Label(

    window,

    text="Translated Text",

    font=("Arial", 14)

).pack()


output_box = Text(

    window,

    height=7,

    width=70,

    font=("Arial", 12)

)

output_box.pack()


button_frame = Frame(window)

button_frame.pack(pady=20)


Button(

    button_frame,

    text="Copy",

    width=15,

    bg="blue",

    fg="white",

    command=copy_text

).grid(row=0, column=0, padx=20)


Button(

    button_frame,

    text="Speak",

    width=15,

    bg="orange",

    fg="white",

    command=speak_text

).grid(row=0, column=1, padx=20)


window.mainloop()
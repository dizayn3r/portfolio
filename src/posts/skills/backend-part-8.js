const post = {
    blocks: [
        { type: "p", text: "OCR turns a photo of a number plate, meter or label into text. Models are good now, but a useful feature depends just as much on the photo before the model and the checks after it." },

        { type: "h2", text: "The full pipeline" },
        { type: "flow", caption: "The model is one step of five.", steps: [
            ["Capture", "guide the user"],
            ["Prepare", "crop, rotate, resize"],
            ["Recognise", "device or cloud"],
            ["Validate", "format and checks"],
            ["Confirm", "the user has the last word"],
        ] },

        { type: "h2", text: "On the device or in the cloud?" },
        { type: "table", head: ["", "On device", "Cloud or a vision model"], rows: [
            ["Works offline", "Yes", "No"],
            ["Cost per image", "None", "Pay per call"],
            ["Printed text, good light", "Very good", "Very good"],
            ["Dirt, curves, odd fonts", "Weaker", "Usually better"],
            ["Privacy", "The photo stays on the phone", "The photo leaves the phone"],
        ] },
        { type: "p", text: "A good mix: try on the device first, and send only the unclear photos to the cloud." },

        { type: "h2", text: "Better photos beat better models" },
        { type: "ul", items: [
            ["Show a frame", "an outline shaped like the target gets people close and straight."],
            ["Warn about blur and darkness", "ask for a new photo immediately, not after the upload."],
            ["Crop before you send", "less background means fewer mistakes, a lower cost and more privacy."],
            ["Fix the rotation", "photos often store it in metadata that some tools ignore."],
        ] },

        { type: "h2", text: "Check and repair" },
        { type: "p", text: "OCR confuses similar characters, such as O and 0 or I and 1. If you know the format, you can fix most of that safely, because each position tells you whether to expect a letter or a digit." },
        { type: "code", lang: "python", code: `import re

TO_DIGIT = str.maketrans("OQDILZSB", "00011258")
TO_LETTER = str.maketrans("01258", "OIZSB")

def clean_plate(raw):
    """Standard Indian plate, for example DL 01 AB 1234. None if it can't be one."""
    text = re.sub(r"[^A-Z0-9]", "", raw.upper())
    if not 8 <= len(text) <= 11:
        return None
    state, rto, series, number = text[:2], text[2:4], text[4:-4], text[-4:]
    fixed = (
        state.translate(TO_LETTER)
        + rto.translate(TO_DIGIT)
        + series.translate(TO_LETTER)
        + number.translate(TO_DIGIT)
    )
    return fixed if re.fullmatch(r"[A-Z]{2}\\d{2}[A-Z]{0,3}\\d{4}", fixed) else None` },
        { type: "p", text: "Real data has exceptions, such as older plates and special series. When the pattern doesn't match, show the raw text to the user instead of rejecting it." },

        { type: "h2", text: "Let people correct it" },
        { type: "p", text: "Show the cropped photo next to an editable field. Highlight uncertain values and never save silently. Store both the model's answer and the final one: the differences are your test set and show you what to improve." },

        { type: "h2", text: "Measure it" },
        { type: "ul", items: [
            ["Full-match accuracy", "how often the whole value is right. Nine correct characters out of ten is still a wrong plate."],
            ["Correction rate", "how often users change the result."],
            ["Test with real photos", "night, rain, dirt and cheap cameras, not only clean samples."],
        ] },
    ],
};

export default post;

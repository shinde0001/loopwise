import re


def redact(text):
    text = re.sub(r"[\w.]+@[\w.]*\w", "[email]", text)
    text = re.sub(r"\b\d{3}-\d{4}\b", "[phone]", text)
    return text


for message in ["call me on 555-0142", "my number is 555 0142", "mail ben@example.org please"]:
    print(redact(message))

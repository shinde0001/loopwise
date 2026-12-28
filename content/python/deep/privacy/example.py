import re


def redact(text):
    text = re.sub(r"[\w.]+@[\w.]*\w", "[email]", text)
    text = re.sub(r"\b\d{3}-\d{4}\b", "[phone]", text)
    text = re.sub(r"\bM\d{4}\b", "[member]", text)
    return text


message = "Please refund me, I am M0142, call 555-0142 or write to anna@example.org"
print(redact(message))

import re

NAMES = ["Anna Roth"]  # a list: a pattern cannot tell a name from other words


def redact(text):
    for name in NAMES:
        text = text.replace(name, "[name]")
    text = re.sub(r"[\w.]+@[\w.]*\w", "[email]", text)
    text = re.sub(r"\b\d{3}-\d{4}\b", "[phone]", text)
    text = re.sub(r"\bM\d{4}\b", "[member]", text)
    return text


message = "Hi, I am Anna Roth, member M0142. I was charged twice on Tuesday at Station 7. Please refund me. Call 555-0142 or write to anna@example.org."
print(redact(message))
print("a name that is not in the list:", redact("My name is Ben Okoro."))

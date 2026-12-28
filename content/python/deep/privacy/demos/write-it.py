import re


def redact(text):
    return re.sub(r"[\w.]+@[\w.]*\w", "[email]", text)


print(redact("write to anna@example.org or ben@example.org please"))
print(redact("no address in this one"))

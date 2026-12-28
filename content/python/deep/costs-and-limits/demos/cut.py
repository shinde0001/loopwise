# file: main.py
from usage import ask_model

messages = [{"role": "user", "content": "Where does my refund go?"}]
for limit in [6, 100]:
    response = ask_model("Answer.", messages, max_tokens=limit)
    print(limit, response["stop_reason"], "->", response["text"])
# file: usage.py
"""A STAND-IN for a rented model that also reports what a request used.
No AI, no internet, no key. Real services cut text into tokens in other ways."""
import re

REPLY = "Refunds go back to the card that paid and arrive after a few days."


def tokens(text):
    """Words and punctuation marks, as a rough stand-in for tokens."""
    return re.findall(r"\w+|[^\w\s]", text)


def count_tokens(system, messages):
    return len(tokens(system)) + sum(len(tokens(m["content"])) for m in messages)


def ask_model(system, messages, max_tokens):
    reply = tokens(REPLY)
    cut = len(reply) > max_tokens
    reply = reply[:max_tokens]
    return {
        "text": " ".join(reply).replace(" .", "."),
        "input_tokens": count_tokens(system, messages),
        "output_tokens": len(reply),
        "stop_reason": "max_tokens" if cut else "end_turn",
    }

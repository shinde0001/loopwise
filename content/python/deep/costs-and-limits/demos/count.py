# file: main.py
from usage import ask_model, tokens

system = "Answer members in one short sentence."
messages = [{"role": "user", "content": "Where does my refund go?"}]
print(tokens(messages[0]["content"]))
response = ask_model(system, messages, max_tokens=100)
print(response["text"])
print("In:", response["input_tokens"], " Out:", response["output_tokens"])
print("Stopped because:", response["stop_reason"])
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

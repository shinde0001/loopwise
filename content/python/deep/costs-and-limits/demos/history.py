# file: main.py
from usage import ask_model

system = "Answer members in one short sentence."


def chat(keep):
    history = []
    total = 0
    for turn in range(1, 9):
        history.append({"role": "user", "content": f"Question number {turn} about my refund."})
        response = ask_model(system, history[-keep:], max_tokens=100)
        total += response["input_tokens"]
        history.append({"role": "assistant", "content": response["text"]})
        if turn in (1, 8):
            print(f"  turn {turn}: {response['input_tokens']} input tokens")
    print(f"  total: {total}")


print("Whole history every time")
chat(1000)
print("Only the last 3 messages")
chat(3)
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

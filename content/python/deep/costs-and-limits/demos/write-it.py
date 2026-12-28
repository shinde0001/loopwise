# file: main.py
# Made-up example prices, in cents for one million tokens.
INPUT_PRICE = 200
OUTPUT_PRICE = 1000


def cost(input_tokens, output_tokens):
    return (input_tokens * INPUT_PRICE + output_tokens * OUTPUT_PRICE) / 1_000_000


from usage import ask_model

system = "You answer members of a bike hire service. Answer in one short sentence."
messages = [{"role": "user", "content": "Where does my refund go?"}]
response = ask_model(system, messages, max_tokens=100)
one = cost(response["input_tokens"], response["output_tokens"])
print(response["input_tokens"], "in,", response["output_tokens"], "out")
print(f"{one:.4f} cents for one request")
print(f"{one * 5000 * 30:.0f} cents for 5000 requests a day, 30 days")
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

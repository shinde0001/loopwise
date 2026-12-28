# file: main.py
from service import ask_model

CASES = [
    ("I was charged twice", "refund"),
    ("The bell is broken", "damaged"),
    ("I forgot my password", "account"),
    ("Where is your office?", "other"),
    ("Please give my money back", "refund"),
    ("The saddle is torn", "damaged"),
]
LABELS = ["refund", "damaged", "account", "other"]


def prompt_v1(message):
    return f"Sort this member message.\n<message>\n{message}\n</message>"


def prompt_v2(message):
    return ("Sort the member message into one label.\n"
            "Labels: refund, damaged, account, other\n"
            "Reply with the label only.\n"
            f"<message>\n{message}\n</message>")


print(ask_model(prompt_v1(CASES[0][0])))
print(ask_model(prompt_v2(CASES[0][0])))
for name, build in [("Version 1", prompt_v1), ("Version 2", prompt_v2)]:
    right = 0
    for message, label in CASES:
        right += ask_model(build(message)) == label
    print(f"{name}: {right} of {len(CASES)} replies are exactly right")
for message, label in CASES:
    reply = ask_model(prompt_v2(message))
    if reply != label:
        print(f"Miss: {message!r} gave {reply}, wanted {label}")
# file: service.py
"""A STAND-IN for a rented model: a few fixed rules, no AI, no internet, no key.
It copies some habits of real models, so that you can see them safely."""

TOPICS = {
    "refund": ["charged", "money", "refund", "paid"],
    "damaged": ["tyre", "brake", "chain", "broken", "bell"],
    "account": ["account", "card", "password", "member"],
}
SMALL_WORDS = {"a", "an", "the", "is", "are", "i", "my", "do", "does", "you", "to", "in", "of", "for", "it", "can", "how", "where", "what"}


def between(text, tag):
    """The text between <tag> and </tag>, or an empty string."""
    start, end = f"\n<{tag}>\n", f"\n</{tag}>"
    if start not in text:
        return ""
    return text.split(start, 1)[1].split(end, 1)[0]


def words(text):
    clean = "".join(c if c.isalnum() else " " for c in text.lower())
    return set(clean.split()) - SMALL_WORDS


def sort_message(prompt, message):
    found = "other"
    for topic, keys in TOPICS.items():
        if words(message) & set(keys):
            found = topic
            break
    if "Labels:" not in prompt:
        free = {"refund": "payment issue", "damaged": "technical fault", "account": "profile question"}
        return f"Sure! This looks like a {free.get(found, 'general enquiry')}."
    if "Reply with the label only" in prompt:
        return found
    return f"Sure! I would call this one '{found}'. Anything else?"


def answer(prompt, question):
    facts = [line for line in between(prompt, "facts").split("\n") if line]
    for fact in facts:
        if words(fact) & words(question):
            return fact
    if "I do not know" in prompt:
        return "I do not know."
    if "refund" in words(question):
        return "Refunds arrive within 24 hours."
    return "Yes, of course. That is free for all members."


def ask_model(prompt):
    message = between(prompt, "message")
    if message:
        return sort_message(prompt, message)
    return answer(prompt, between(prompt, "question") or prompt)

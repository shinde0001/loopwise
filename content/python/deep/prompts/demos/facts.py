# file: main.py
from service import ask_model


def ask_about(question, facts=None, strict=False):
    lines = ["You answer questions of members of a bike hire service."]
    if strict:
        lines.append("Use only the facts. If they do not answer, reply: I do not know.")
    if facts:
        lines += ["<facts>", *facts, "</facts>"]
    lines += ["<question>", question, "</question>"]
    return ask_model("\n".join(lines))


facts = ["A refund takes a few days to arrive.",
         "Lost things are kept for 30 days."]
question = "When will my refund arrive?"
print("No facts:  ", ask_about(question))
print("With facts:", ask_about(question, facts, strict=True))
question = "Do you sell helmets?"
print("Facts only:", ask_about(question, facts))
print("Strict:    ", ask_about(question, facts, strict=True))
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

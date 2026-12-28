def check(text, stop_reason):
    if stop_reason == "max_tokens":
        return "cut short: do not show"
    if stop_reason == "refusal":
        return "declined: send to a person"
    if not text.strip():
        return "empty: send to a person"
    return "show"


# Replies that arrived without any error.
print(check("A refund takes a few days.", "end_turn"))
print(check("A refund takes a", "max_tokens"))
print(check("", "refusal"))
print(check("   ", "end_turn"))

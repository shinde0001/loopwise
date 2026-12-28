def build_prompt(facts, question):
    lines = [
        "You answer questions of members of a bike hire service.",
        "Use only the facts below.",
        "If they do not answer the question, reply: I do not know.",
        "",
        "<facts>",
        *facts,
        "</facts>",
        "<question>",
        question,
        "</question>",
    ]
    return "\n".join(lines)


facts = ["A refund goes back to the card that paid."]
prompt = build_prompt(facts, "Where does my refund go?")
print(prompt)
print("Words sent:", len(prompt.split()))

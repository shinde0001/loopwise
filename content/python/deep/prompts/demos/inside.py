def between(text, tag):
    start = f"<{tag}>\n"
    end = f"\n</{tag}>"
    rest = text.split(start, 1)[1]
    return rest.split(end, 1)[0]


prompt = "Answer briefly.\n<question>\nWhere is my bag?\n</question>"
print(between(prompt, "question"))

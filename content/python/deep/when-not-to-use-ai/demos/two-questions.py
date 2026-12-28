def advice(rule, examples):
    if rule:
        return "use ordinary code"
    if not examples:
        return "collect checked examples first"
    return "AI can help"


for rule, examples in [(True, False), (False, False), (False, True)]:
    print(rule, examples, "->", advice(rule, examples))

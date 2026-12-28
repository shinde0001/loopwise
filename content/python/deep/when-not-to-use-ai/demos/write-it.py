def advice(rule, examples):
    if rule:
        return "use ordinary code"
    if not examples:
        return "collect checked examples first"
    return "AI can help"


print(advice(True, True))
print(advice(False, False))
print(advice(False, True))

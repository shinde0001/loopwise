def advice(answers):
    if answers["rule"]:
        return "use ordinary code"
    if not answers["examples"]:
        return "collect checked examples first"
    if not answers["cheap_mistakes"]:
        return "let it suggest, a person decides"
    if answers["must_explain"]:
        return "prefer simple rules you can show"
    if not answers["watched"]:
        return "do not start: nobody will watch it"
    return "AI can help"


# Five questions, each answered yes (True) or no (False): 32 combinations.
names = ["rule", "examples", "cheap_mistakes", "must_explain", "watched"]
counts = {}
for n in range(32):
    answers = {name: bool((n >> (4 - i)) & 1) for i, name in enumerate(names)}
    result = advice(answers)
    counts[result] = counts.get(result, 0) + 1
for result in sorted(counts):
    print(f"{counts[result]:2} of 32 combinations: {result}")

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


cases = {
    "bill a ride": dict(rule=True, examples=True, cheap_mistakes=False, must_explain=True, watched=True),
    "check frames in photos": dict(rule=False, examples=True, cheap_mistakes=True, must_explain=False, watched=True),
    "refuse a member": dict(rule=False, examples=True, cheap_mistakes=False, must_explain=True, watched=True),
    "read a new language": dict(rule=False, examples=False, cheap_mistakes=True, must_explain=False, watched=True),
}
for name, answers in cases.items():
    print(f"{name:24} {advice(answers)}")

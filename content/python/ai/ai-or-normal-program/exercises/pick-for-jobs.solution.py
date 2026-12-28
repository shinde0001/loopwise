def choose(rule, examples, ok):
    if rule:
        return "write the rule"
    if not examples:
        return "collect examples first"
    if ok:
        return "learn from examples"
    return "learn, and let a person decide"


n = int(input())
for _ in range(n):
    name, rule, examples, ok = input().split(",")
    print(f"{name}: {choose(rule == 'yes', examples == 'yes', ok == 'yes')}")

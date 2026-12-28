def choose(rule_fits_a_page, has_examples, mistake_is_ok):
    if rule_fits_a_page:
        return "write the rule"
    if not has_examples:
        return "collect examples first"
    if mistake_is_ok:
        return "learn from examples"
    return "learn, and let a person decide"


jobs = [
    ("price of a trip", True, True, True),
    ("bikes needed tomorrow", False, True, True),
    ("which member to warn", False, True, False),
    ("is a new station popular", False, False, True),
]
for name, rule, examples, ok in jobs:
    print(f"{name}: {choose(rule, examples, ok)}")

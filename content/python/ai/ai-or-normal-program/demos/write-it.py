def choose(rule_fits_a_page, has_examples, mistake_is_ok):
    if rule_fits_a_page:
        return "write the rule"
    if not has_examples:
        return "collect examples first"
    if mistake_is_ok:
        return "learn from examples"
    return "learn, and let a person decide"


print(choose(False, True, True))
print(choose(False, True, False))
print(choose(True, False, False))

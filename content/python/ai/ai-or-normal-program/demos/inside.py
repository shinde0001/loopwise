rule_fits_a_page = False
has_examples = True
mistake_is_ok = False

if rule_fits_a_page:
    way = "write the rule"
elif not has_examples:
    way = "collect examples first"
elif mistake_is_ok:
    way = "learn from examples"
else:
    way = "learn, and let a person decide"
print(way)

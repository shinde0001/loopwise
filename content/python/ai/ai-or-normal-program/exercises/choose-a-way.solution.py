rule = input().strip() == "yes"
examples = input().strip() == "yes"
mistake_ok = input().strip() == "yes"

if rule:
    print("write the rule")
elif not examples:
    print("collect examples first")
elif mistake_ok:
    print("learn from examples")
else:
    print("learn, and let a person decide")

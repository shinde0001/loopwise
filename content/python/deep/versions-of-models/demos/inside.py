live = "v1"
before = "v1"
for step in ["promote v2", "promote v3", "rollback", "rollback"]:
    if step.startswith("promote"):
        before = live
        live = step.split()[1]
    else:
        live, before = before, live
    print(step, "->", live)

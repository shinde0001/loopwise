allowed = ["answer", "hand-over"]
needs_person = ["hand-over"]

for action in ["answer", "hand-over", "refund-all"]:
    if action in needs_person:
        print(action, "-> a person looks first")
    elif action in allowed:
        print(action, "-> done")
    else:
        print(action, "-> blocked")

allowed = ["answer", "hand-over", "refund"]
needs_person = ["refund"]

for action in ["answer", "refund", "refund-all"]:
    if action in needs_person:
        print(action, "-> a person looks first")
    elif action in allowed:
        print(action, "-> done")
    else:
        print(action, "-> blocked")

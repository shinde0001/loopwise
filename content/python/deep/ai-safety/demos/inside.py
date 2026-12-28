allowed = ["answer", "hand-over"]
for action in ["answer", "refund-all", "hand-over"]:
    if action in allowed:
        print(action, "-> done")
    else:
        print(action, "-> blocked")

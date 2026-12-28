LIMIT = 3     # requests
WINDOW = 60   # seconds

sent_at = []
# The times are written down here, so that every run is the same.
for now in [0, 10, 20, 30, 59, 61, 65, 75]:
    sent_at = [t for t in sent_at if now - t < WINDOW]
    if len(sent_at) < LIMIT:
        sent_at.append(now)
        print(f"second {now:2}: sent")
    else:
        wait = sent_at[0] + WINDOW - now
        print(f"second {now:2}: wait {wait} s")

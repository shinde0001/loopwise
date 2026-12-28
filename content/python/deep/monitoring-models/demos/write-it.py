declined = [0.10, 0.12, 0.09, 0.11, 0.20, 0.24, 0.25, 0.23]
limit = 0.15

for day, share in enumerate(declined, start=1):
    if share > limit:
        print("alarm on day", day)
        break
else:
    print("no alarm")

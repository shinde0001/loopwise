import sys

lines = sys.stdin.read().splitlines()
labels = lines[0].split()

for reply in lines[1:]:
    # Only a known label may pass. Everything else must print `person`.
    cleaned = reply.strip().strip(".").lower()
    if cleaned in labels:
        print(cleaned)
    else:
        print("person")

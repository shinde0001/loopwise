import sys

lines = sys.stdin.read().splitlines()
budget = int(lines[0])
messages = []
for line in lines[1:]:
    size, text = line.split(";")
    messages.append((int(size), text))

# Keep the newest messages that fit into the budget together.
kept = []
used = 0
for size, text in reversed(messages):
    if used + size > budget:
        break
    used += size
    kept.append(text)
for text in reversed(kept):
    print(text)

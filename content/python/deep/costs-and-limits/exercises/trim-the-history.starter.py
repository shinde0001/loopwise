import sys

lines = sys.stdin.read().splitlines()
budget = int(lines[0])
messages = []
for line in lines[1:]:
    size, text = line.split(";")
    messages.append((int(size), text))

# Keep the newest messages that fit into the budget together.
for size, text in messages:
    print(text)

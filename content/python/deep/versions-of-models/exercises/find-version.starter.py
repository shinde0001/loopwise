import sys

log = {}
for line in sys.stdin.read().splitlines():
    parts = line.split()
    if len(parts) == 3:
        # Remember the model and the prompt of this answer under its number.
        pass
    elif len(parts) == 1:
        # A question: print the model and the prompt, or `unknown`.
        print(f"{parts[0]}: unknown")

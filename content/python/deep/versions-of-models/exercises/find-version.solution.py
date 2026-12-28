import sys

log = {}
for line in sys.stdin.read().splitlines():
    parts = line.split()
    if len(parts) == 3:
        log[parts[0]] = (parts[1], parts[2])
    elif len(parts) == 1:
        if parts[0] in log:
            model, prompt = log[parts[0]]
            print(f"{parts[0]}: {model} {prompt}")
        else:
            print(f"{parts[0]}: unknown")

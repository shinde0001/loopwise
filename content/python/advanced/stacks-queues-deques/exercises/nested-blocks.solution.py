n = int(input())
open_blocks = []
problem = None

for number in range(1, n + 1):
    words = input().split()
    if problem is not None or len(words) != 2:
        continue
    word, name = words
    if word == "begin":
        open_blocks.append(name)
    elif word == "end":
        if not open_blocks:
            problem = f"Line {number}: end {name}, but nothing is open"
        elif open_blocks[-1] != name:
            problem = f"Line {number}: end {name}, but {open_blocks[-1]} is open"
        else:
            open_blocks.pop()

if problem is not None:
    print(problem)
elif open_blocks:
    print(f"Not closed: {', '.join(open_blocks)}")
else:
    print("OK")

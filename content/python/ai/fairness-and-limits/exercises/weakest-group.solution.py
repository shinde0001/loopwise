smallest = int(input())
groups = []
while True:
    try:
        line = input()
    except EOFError:
        break
    if line.strip():
        name, members, right = line.split()
        groups.append((name, int(members), int(right)))

weakest = None
for name, members, right in groups:
    if members < smallest:
        print("Too few to judge:", name)
    else:
        share = right / members
        if weakest is None or share < weakest[1]:
            weakest = (name, share)

if weakest is None:
    print("No group to compare")
else:
    print(f"Weakest: {weakest[0]} {weakest[1] * 100:.0f}%")

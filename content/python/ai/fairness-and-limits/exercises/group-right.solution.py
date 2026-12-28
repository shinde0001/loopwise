count = int(input())
members = {}
right = {}
for _ in range(count):
    group, answer, true = input().split()
    members[group] = members.get(group, 0) + 1
    right[group] = right.get(group, 0) + (answer == true)

for group in sorted(members):
    print(f"{group}: {right[group]} of {members[group]}")

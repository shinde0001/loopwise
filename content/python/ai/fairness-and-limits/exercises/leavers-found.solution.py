count = int(input())
found = {}
left = {}
alarms = {}
stayed = {}
for _ in range(count):
    group, answer, true = input().split()
    for table in (found, left, alarms, stayed):
        table.setdefault(group, 0)
    if true == "1":
        left[group] += 1
        found[group] += answer == "1"
    else:
        stayed[group] += 1
        alarms[group] += answer == "1"

for group in sorted(left):
    print(f"{group}: found {found[group]} of {left[group]}, false alarms {alarms[group]} of {stayed[group]}")

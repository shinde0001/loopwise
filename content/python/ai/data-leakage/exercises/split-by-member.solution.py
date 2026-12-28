count = int(input())
records = []
while True:
    try:
        records.append(input().strip())
    except EOFError:
        break

test_members = []
for member in records:
    if member not in test_members and len(test_members) < count:
        test_members.append(member)

test = [m for m in records if m in test_members]
train = [m for m in records if m not in test_members]
print("train:", len(train))
print("test:", len(test))

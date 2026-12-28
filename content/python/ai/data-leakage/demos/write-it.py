records = [
    ("M001", "first"), ("M002", "first"), ("M003", "first"), ("M004", "first"),
    ("M001", "second"), ("M002", "second"), ("M003", "second"), ("M004", "second"),
]

train = records[:6]
test = records[6:]
print("cut by position, test part:", [r[0] for r in test])
shared = {r[0] for r in train} & {r[0] for r in test}
print("members in both parts:", sorted(shared))

test_members = {"M003", "M004"}
train = [r for r in records if r[0] not in test_members]
test = [r for r in records if r[0] in test_members]
shared = {r[0] for r in train} & {r[0] for r in test}
print("cut by member, in both parts:", sorted(shared))
print("records:", len(train), "for training,", len(test), "for testing")

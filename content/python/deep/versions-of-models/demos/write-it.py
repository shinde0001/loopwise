history = ["v1"]


def promote(version):
    history.append(version)


def rollback():
    if len(history) > 1:
        history.pop()


promote("v2")
promote("v3")
rollback()
print("live:", history[-1])
print("kept:", history)

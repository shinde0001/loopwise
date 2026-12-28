history = ["v1"]


def promote(version):
    history.append(version)
    print("now live:", history[-1])


def rollback():
    if len(history) == 1:
        print("nothing to go back to")
        return
    history.pop()
    print("back to:", history[-1])


promote("v2")
promote("v3")
rollback()
rollback()
rollback()
print("history:", history)

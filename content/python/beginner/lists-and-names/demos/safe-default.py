def note(bike, log=None):
    if log is None:
        log = []
    log.append(bike)
    return log


print(note(7))
print(note(12))

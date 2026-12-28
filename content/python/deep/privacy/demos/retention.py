# One record for each day of the log: (day number, requests). Keep 30 days.
log = [(day, 100 + day) for day in range(1, 41)]
KEEP = 30

latest = max(day for day, _ in log)
kept = [(day, n) for day, n in log if day > latest - KEEP]
print("records before:", len(log))
print("records kept:  ", len(kept), "from day", kept[0][0], "to day", kept[-1][0])
print("deleted:       ", len(log) - len(kept))

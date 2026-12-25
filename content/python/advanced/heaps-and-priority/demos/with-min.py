repairs = [(3, 12), (1, 31), (2, 7), (3, 40)]

while repairs:
    job = min(repairs)
    repairs.remove(job)
    print("Fixing bike", job[1], "urgency", job[0])

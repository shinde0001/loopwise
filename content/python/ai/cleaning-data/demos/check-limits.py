counts = [96, 9999, 120, -30, 140]
LOW = 0
HIGH = 500
reasons = []
for count in counts:
    if count < LOW:
        reasons.append("below " + str(LOW))
    elif count > HIGH:
        reasons.append("above " + str(HIGH))
    else:
        reasons.append("ok")
print(reasons)

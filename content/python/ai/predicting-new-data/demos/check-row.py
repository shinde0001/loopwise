columns = ["months", "rides_per_month", "complaints"]
ranges = {"months": (1, 48), "rides_per_month": (0, 34), "complaints": (0, 4)}


def problems(row):
    found = []
    for name in columns:
        if name not in row:
            found.append("missing " + name)
        elif not ranges[name][0] <= row[name] <= ranges[name][1]:
            found.append(name + " " + str(row[name]) + " is outside " + str(ranges[name]))
    return found


print(problems({"months": 3, "rides_per_month": 2, "complaints": 3}))
print(problems({"months": 400, "rides_per_month": 12}))
print(problems({"months": 18, "rides_per_month": -5, "complaints": 1}))

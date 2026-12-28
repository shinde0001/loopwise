groups = {
    "Priyanka's photos": (48, 60),
    "workshop photos": (16, 30),
}

rates = {}
for name, (right, total) in groups.items():
    rates[name] = 100 * right // total
    print(f"{name:18} {right} of {total} right = {rates[name]}%")
gap = max(rates.values()) - min(rates.values())
print("gap:", gap, "points")

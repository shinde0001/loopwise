def gate(old, new, allowed_loss=2):
    reasons = []
    for name in old:
        if new[name] < old[name] - allowed_loss:
            reasons.append(f"{name} lost {old[name] - new[name]}")
    return reasons


old = {"Priyanka's photos": 48, "workshop photos": 16}
new = {"Priyanka's photos": 47, "workshop photos": 27}
print(gate(old, new))
print(gate(old, new, allowed_loss=0))

def without_short(trips):
    kept = []
    for minutes in trips:
        if minutes >= 5:
            kept.append(minutes)
    return kept


september = [42, 3, 65]
backup = september.copy()
september.append(18)

print("Now:", september)
print("Backup:", backup)
print("Without short:", without_short(september))
print("Still complete:", september)

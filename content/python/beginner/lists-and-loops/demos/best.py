trips = [18, 42, 7, 90, 65]
best = 0
for i in range(1, len(trips)):
    if trips[i] > trips[best]:
        best = i
print(f"Trip {best + 1}: {trips[best]} minutes")

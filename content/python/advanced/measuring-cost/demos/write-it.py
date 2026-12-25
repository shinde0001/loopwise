riders = ["Mira", "Jo", "Ben", "Ana", "Kai"]

pairs = 0
for i in range(len(riders)):
    for j in range(i + 1, len(riders)):
        pairs += 1

print(len(riders), "riders,", pairs, "pairs")

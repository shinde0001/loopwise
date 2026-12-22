stands = 4
free = 0

for stand in range(1, stands + 1):
    answer = input(f"Stand {stand}: is there a bike? ").strip()
    if answer == "no":
        free += 1

print(f"\nFree stands: {free} of {stands}")

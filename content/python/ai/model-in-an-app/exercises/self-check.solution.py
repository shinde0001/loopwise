threshold = float(input())
count = int(input())

passed = 0
for _ in range(count):
    chance, expected = input().split()
    decision = "call" if float(chance) >= threshold else "no"
    if decision == expected:
        print("ok")
        passed += 1
    else:
        print("WRONG")
print(passed, "of", count, "checks passed")

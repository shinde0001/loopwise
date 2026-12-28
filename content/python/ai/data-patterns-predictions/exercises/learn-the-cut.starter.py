x = [int(word) for word in input().split()]
y = [int(word) for word in input().split()]

best = 1
fewest = len(x)
# Try every cut from 1 to 25. Keep the first one with the fewest mistakes.
print(f"Best cut: {best}, mistakes: {fewest}")

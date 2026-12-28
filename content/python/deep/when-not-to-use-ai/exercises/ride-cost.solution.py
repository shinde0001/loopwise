import sys

for word in sys.stdin.read().split():
    minutes = int(word)
    extra = max(0, minutes - 30)
    print(minutes, "->", 10 * ((extra + 9) // 10), "cents")

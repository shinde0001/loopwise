count = int(input())
settings = []
for _ in range(count):
    depth, leaf, right = (int(v) for v in input().split())
    settings.append((depth, leaf, right))

depth, leaf, right = sorted(settings, key=lambda s: (-s[2], s[0], -s[1]))[0]
print("Chosen: depth", depth, "leaf", leaf)
print("Validation:", right)

from collections import defaultdict

groups = defaultdict(list)
left_out = 0

n = int(input())
for _ in range(n):
    line = input()
    # Check the line, then put the name into its group.

print(f"Left out: {left_out}")

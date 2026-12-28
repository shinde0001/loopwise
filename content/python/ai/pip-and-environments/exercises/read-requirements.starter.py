n = int(input())
for _ in range(n):
    line = input().strip()
    # A line is `name==version`, or only `name` when any version will do.
    print(line)

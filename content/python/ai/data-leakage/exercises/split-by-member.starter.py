count = int(input())
records = []
while True:
    try:
        records.append(input().strip())
    except EOFError:
        break

# The first `count` different members go to the test part, with all their records.

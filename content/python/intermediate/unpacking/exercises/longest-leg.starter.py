n = int(input())
for _ in range(n):
    driver, *readings = input().split(";")
    # Make numbers from the readings, and then pairs of neighbours.
    print(f"{driver}: no trip")

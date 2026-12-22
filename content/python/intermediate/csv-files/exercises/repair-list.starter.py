count = int(input())

with open("repairs.csv", "w", encoding="utf-8") as f:
    f.write("bike,note\n")
    for number in range(count):
        bike, note = input().split(";")
        f.write(f"{bike},{note}\n")

with open("repairs.csv", encoding="utf-8") as f:
    print(f.read(), end="")

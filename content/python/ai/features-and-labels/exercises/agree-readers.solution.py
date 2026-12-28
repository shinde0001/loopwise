first = input().split()
second = input().split()

if len(first) != len(second):
    print("Different lengths")
else:
    third = []
    for number in range(len(first)):
        if first[number] != second[number]:
            third.append(str(number + 1))
    print(f"Agree: {len(first) - len(third)} of {len(first)}")
    print("Third look: " + (" ".join(third) if third else "none"))

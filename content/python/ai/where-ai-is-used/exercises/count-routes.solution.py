high = int(input())
low = int(input())
scores = [int(word) for word in input().split()]

spam = 0
inbox = 0
person = 0
for score in scores:
    if score >= high:
        spam += 1
    elif score <= low:
        inbox += 1
    else:
        person += 1
print(f"spam {spam}, inbox {inbox}, a person {person}")

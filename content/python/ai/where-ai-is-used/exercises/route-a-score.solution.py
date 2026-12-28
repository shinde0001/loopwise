high = int(input())
low = int(input())
score = int(input())

if score >= high:
    print("spam")
elif score <= low:
    print("inbox")
else:
    print("person")

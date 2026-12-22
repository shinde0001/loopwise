def section(title):
    print("==", title)


for _ in range(int(input())):
    title, text = input().split()
    section(title)
    print(text)

n = int(input())
minutes = {}

for i in range(n):
    name, text = input().split(";")
    minutes[name] = int(text)

for name, total in minutes.items():
    print(f"{name}: {total}")

size = int(input())
days = []
for text in input().split():
    days.append(int(text))
if len(days) == 0:
    print("No days")
for start in range(0, len(days), size):
    print(days[start:start + size])

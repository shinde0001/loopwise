n = int(input())
found = 0

for i in range(n):
    message = input()
    if "brake" in message.lower():
        found = found + 1

print("Brake messages:", found)

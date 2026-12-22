n = int(input())
phones = {}

for i in range(n):
    name, phone = input().split(";")
    phones[name] = phone

wanted = input()
print(phones.get(wanted, "unknown"))

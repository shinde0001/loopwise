def show(names):
    if len(names) == 0:
        return "nobody"
    return ", ".join(sorted(names))


monday = set(input().split())
tuesday = set(input().split())

print("Both days:", show(monday & tuesday))
print("Only Monday:", show(monday - tuesday))

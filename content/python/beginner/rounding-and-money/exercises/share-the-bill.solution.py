total = int(input())
people = int(input())

each = total // people
last = each + total % people

print(f"Each: {each / 100:.2f}")
print(f"The last one: {last / 100:.2f}")

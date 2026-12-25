changes = []
changes.append("price Park 120")
changes.append("close Zoo")
changes.append("price Zoo 90")

print("Undo:", changes.pop())
print("Undo:", changes.pop())
print("Left:", changes)
print("The next undo would be:", changes[-1])

train = input().split()
test = input().split()

shared = [member for member in test if member in train]
print("Shared:", len(shared))
if shared:
    print("Leak")
else:
    print("Clean")

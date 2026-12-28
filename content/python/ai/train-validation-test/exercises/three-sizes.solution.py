size = int(input())
train_share, validation_share = input().split()
train = size * int(train_share) // 100
validation = size * int(validation_share) // 100
test = size - train - validation
print(f"Train: {train}")
print(f"Validation: {validation}")
print(f"Test: {test}")

train_right, train_all = input().split()
test_right, test_all = input().split()

train_score = int(train_right) / int(train_all)
test_score = int(test_right) / int(test_all)
gap = train_score - test_score

print(f"Train: {train_score:.2f}")
print(f"Test: {test_score:.2f}")
print(f"Gap: {gap:.2f}")
if gap > 0.15:
    print("Overfitting")
else:
    print("No sign")

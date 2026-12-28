val_right, val_all = (int(v) for v in input().split())
test_right, test_all = (int(v) for v in input().split())
lazy_right = int(input())

val_score = val_right / val_all
test_score = test_right / test_all
print(f"Validation: {val_score:.2f}")
print(f"Test: {test_score:.2f}")
print(f"Drop: {val_score - test_score:.2f}")
if test_right > lazy_right:
    print("Beats the lazy answer: yes")
else:
    print("Beats the lazy answer: no")

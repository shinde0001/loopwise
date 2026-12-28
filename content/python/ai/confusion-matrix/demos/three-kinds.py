from sklearn.metrics import confusion_matrix

kinds = ["fine", "worn", "loose"]
y = ["fine"] * 6 + ["worn"] * 4 + ["loose"] * 2
p = ["fine", "fine", "fine", "fine", "worn", "fine",
     "worn", "worn", "loose", "worn",
     "loose", "worn"]

matrix = confusion_matrix(y, p, labels=kinds)
for i in range(3):
    print(kinds[i].ljust(6), matrix[i].tolist())
print("right:", int(matrix.trace()), "of", len(y))

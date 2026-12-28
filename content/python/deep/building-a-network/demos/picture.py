from sklearn.datasets import load_digits

digits = load_digits()
print(digits.data.shape, digits.target.shape)
print("label:", digits.target[0])
for row in digits.images[0]:
    print("".join(" .:#"[min(3, int(v) // 4)] * 2 for v in row))

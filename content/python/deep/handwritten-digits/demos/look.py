from sklearn.datasets import load_digits

digits = load_digits()
print("pictures:", digits.images.shape)
print("label:", digits.target[0])
for row in digits.images[0]:
    print("".join(" .:-=+*#%@"[int(v) * 9 // 16] for v in row))

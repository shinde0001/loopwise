precision = 12 / 50
recall = 12 / 12
mean = (precision + recall) / 2
f1 = 2 * precision * recall / (precision + recall)
print("precision:", precision, "recall:", recall)
print("plain mean:", round(mean, 2))
print("F1:", round(f1, 2))

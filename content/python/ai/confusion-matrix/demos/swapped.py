from sklearn.metrics import confusion_matrix

y = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
p = [1, 1, 0, 1, 1, 0, 0, 0, 0, 0]
print("truth first:", confusion_matrix(y, p).tolist())
print("answers first:", confusion_matrix(p, y).tolist())

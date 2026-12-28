# file: main.py
from sklearn.model_selection import KFold

rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"]
for number, (train_places, val_places) in enumerate(KFold(n_splits=5).split(rows), start=1):
    print("round", number, "- validate on", [rows[i] for i in val_places], "- train on", len(train_places))

days = [
    (1, 1.0, 4.0),
    (2, 2.0, 7.5),
    (3, 1.5, 8.5),
    (4, 3.0, 12.0),
    (5, 2.5, 13.0),
    (6, 1.0, 14.0),
    (2, 3.0, 8.0),
    (3, 2.0, 9.5),
]
line = input().split()
epochs = int(line[0])
size = int(line[1])
# Train with the rate 0.02 from zeros, then print: Loss after 10 epochs: 0.127

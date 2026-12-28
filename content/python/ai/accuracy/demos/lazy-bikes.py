# 100 bikes were checked. 1 means "loose brake". These numbers are made up for the lesson.
y = [1] * 5 + [0] * 95
lazy = [0] * 100

right = 0
found = 0
for answer, label in zip(lazy, y):
    if answer == label:
        right += 1
    if answer == 1 and label == 1:
        found += 1

print("right:", right, "of", len(y))
print("accuracy:", right / len(y))
print("loose brakes found:", found, "of", sum(y))

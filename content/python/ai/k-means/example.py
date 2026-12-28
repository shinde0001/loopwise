def squared_gap(a, b):
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2


def nearest(point, centres):
    best = 0
    for i in range(1, len(centres)):
        if squared_gap(point, centres[i]) < squared_gap(point, centres[best]):
            best = i
    return best


def mean_point(group):
    months = sum(p[0] for p in group) / len(group)
    rides = sum(p[1] for p in group) / len(group)
    return (round(months, 2), round(rides, 2))


points = [(2, 4), (3, 6), (4, 5), (20, 25), (22, 27), (24, 26)]
centres = [points[0], points[1]]

for round_number in range(1, 4):
    labels = []
    for p in points:
        labels.append(nearest(p, centres))
    centres = []
    for i in range(2):
        group = []
        for p, label in zip(points, labels):
            if label == i:
                group.append(p)
        centres.append(mean_point(group))
    print("round", round_number, labels, centres)

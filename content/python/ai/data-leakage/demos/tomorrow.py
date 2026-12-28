boxes = [12, 14, 13, 18, 22, 21, 15, 13, 19, 24, 20, 16]
honest_miss = []
leaky_miss = []
for day in range(3, len(boxes) - 1):
    honest = sum(boxes[day - 3:day]) / 3
    leaky = sum(boxes[day - 1:day + 2]) / 3
    honest_miss.append(abs(honest - boxes[day]))
    leaky_miss.append(abs(leaky - boxes[day]))
print("days:", len(honest_miss))
print("past three days:   average miss", round(sum(honest_miss) / len(honest_miss), 2))
print("with tomorrow in:  average miss", round(sum(leaky_miss) / len(leaky_miss), 2))

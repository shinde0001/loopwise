rides = [3, 4, 5, 18, 20, 22]
centres = [3.0, 4.0]

for round_number in range(1, 6):
    groups = [[], []]
    for value in rides:
        gap_0 = abs(value - centres[0])
        gap_1 = abs(value - centres[1])
        if gap_0 <= gap_1:
            groups[0].append(value)
        else:
            groups[1].append(value)
    new_centres = [sum(g) / len(g) for g in groups]
    print("round", round_number, "centres", new_centres)
    if new_centres == centres:
        print("nothing moved: stop")
        break
    centres = new_centres

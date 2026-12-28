tray = [
    "..........",
    ".###......",
    ".###...#..",
    ".###..##..",
    "..........",
]

dark = []
for row in tray:
    for cell in row:
        dark.append(cell == "#")

edge = 0
for r in range(len(tray)):
    for c in range(len(tray[0])):
        if tray[r][c] == "#":
            beside = [tray[r - 1][c], tray[r + 1][c], tray[r][c - 1], tray[r][c + 1]]
            if "." in beside:
                edge += 1

print("part pixels:", sum(dark))
print("on the outline:", edge)

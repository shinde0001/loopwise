import numpy as np

# Three lines: one for each station, with the trips of the same days.
rows = [input().split() for _ in range(3)]
grid = np.array(rows, dtype=int)

print("Per station:", [])
print("Per day:", [])

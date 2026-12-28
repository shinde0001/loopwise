rows = int(input())
picture = [[int(v) for v in input().split()] for _ in range(rows)]
weights = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]

# Slide the 3 by 3 window over the picture, with no padding, and print one line of numbers per row.
print([])

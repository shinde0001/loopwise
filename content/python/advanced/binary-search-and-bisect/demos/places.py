from bisect import bisect_left, bisect_right

starts = [600, 615, 615, 615, 650]

print(bisect_left(starts, 615))
print(bisect_right(starts, 615))
print(bisect_left(starts, 620))
print(bisect_left(starts, 500), bisect_left(starts, 900))

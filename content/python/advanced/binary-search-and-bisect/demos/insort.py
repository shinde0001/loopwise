from bisect import insort

starts = [600, 615, 650]
insort(starts, 630)
insort(starts, 590)
print(starts)

starts = [600, 615, 630, 650]
wanted = 630

low = 0
high = len(starts)
while low < high:
    middle = (low + high) // 2
    if starts[middle] < wanted:
        low = middle + 1
    else:
        high = middle

print(low)

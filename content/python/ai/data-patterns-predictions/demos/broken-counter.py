x = [5, 7, 6, 8, 12, 11, 14, 12]
y = [0, 0, 0, 0, 1, 1, 1, 1]
cut = 9

# The counter at a station broke and reports minus 3 riders.
riders = -3
p = 1 if riders >= cut else 0
print("riders:", riders)
print("the learned rule says:", p)

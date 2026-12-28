x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
line = input().split()
rate = float(line[0])
goal = float(line[1])
# Start at weight 0 and bias 0. Take steps until the loss is below the goal.

import numpy as np
from sklearn.linear_model import LogisticRegression

rides = np.array([float(part) for part in input().split()]).reshape(-1, 1)
left = np.array([int(part) for part in input().split()])
new = float(input())
# Fit a LogisticRegression on rides and left.
# Print: p 0.82   (the chance of leaving for the new member, two decimals)
# then on a second line: leaves (p is 0.5 or more) or stays

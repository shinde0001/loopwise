import numpy as np
from sklearn.linear_model import LinearRegression

temperature = np.array([float(part) for part in input().split()]).reshape(-1, 1)
trips = np.array([float(part) for part in input().split()])
new = float(input())
# Fit a line on the known days, then print: 130 trips
# If the new temperature is below or above all known days, print on a second line: Outside the known days

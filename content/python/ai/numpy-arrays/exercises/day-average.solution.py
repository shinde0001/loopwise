import numpy as np

trips = np.array(input().split(), dtype=int)
mean = trips.mean()
print(f"Mean {mean:.1f}, {(trips > mean).sum()} days above")

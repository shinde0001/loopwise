import numpy as np

trips = np.array(input().split(), dtype=int)
limit = int(input())

busy = trips[trips > limit]
print(f"Over {limit}: {len(busy)} of {len(trips)} days, {busy.tolist()}")
if len(busy) == 0:
    print("Mean of those: none")
else:
    print(f"Mean of those: {busy.mean():.1f}")

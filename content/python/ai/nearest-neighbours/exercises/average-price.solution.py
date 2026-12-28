first = input().split()
k = int(first[0])
new = float(first[1])
sizes = input().split()
prices = input().split()

houses = sorted(zip(sizes, prices), key=lambda pair: abs(float(pair[0]) - new))
nearest = [float(price) for _, price in houses[:k]]
print("Neighbours:", " ".join(str(int(price)) for price in nearest))
print("Price: {:.1f}".format(sum(nearest) / len(nearest)))

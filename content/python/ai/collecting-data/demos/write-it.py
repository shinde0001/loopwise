days = ["rain", "rain", "sunny", "cloudy", "rain", "cloudy", "rain", "rain"]
kinds = ["sunny", "cloudy", "rain"]

smallest = None
for kind in kinds:
    n = days.count(kind)
    print(f"{kind:7} {'#' * n} {n}")
    if smallest is None or n < smallest:
        smallest = n
print("The smallest group has", smallest)

def make_limit(most):
    def fits(number):
        return number <= most

    return fits


bikes = [3, 12, 7, 20]
small = make_limit(10)
print(list(filter(small, bikes)))
print([n for n in bikes if make_limit(15)(n)])

def make_counter():
    count = 0

    def tick():
        nonlocal count
        count += 1
        return count

    return tick


park = make_counter()
zoo = make_counter()
park()
park()
zoo()

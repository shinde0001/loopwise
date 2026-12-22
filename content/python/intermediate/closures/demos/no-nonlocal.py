def make_counter():
    count = 0

    def tick():
        count += 1
        return count

    return tick


tick = make_counter()
print(tick())

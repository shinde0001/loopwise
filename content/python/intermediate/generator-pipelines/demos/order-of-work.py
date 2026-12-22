def read(lines):
    for line in lines:
        print("read", line)
        yield int(line)


def long_only(numbers):
    for n in numbers:
        if n > 30:
            print("keep", n)
            yield n


for minutes in long_only(read(["45", "8", "60"])):
    print("use", minutes)

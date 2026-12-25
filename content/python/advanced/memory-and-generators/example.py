import tracemalloc

with open("trips.txt", "w") as file:
    for n in range(50_000):
        file.write(f"{n % 12},{n % 90}\n")


def total_from_list(path):
    with open(path) as file:
        lines = file.readlines()
    return sum(int(line.split(",")[1]) for line in lines)


def total_from_stream(path):
    with open(path) as file:
        return sum(int(line.split(",")[1]) for line in file)


tracemalloc.start()
print(total_from_list("trips.txt"))
list_peak = tracemalloc.get_traced_memory()[1]
tracemalloc.reset_peak()
print(total_from_stream("trips.txt"))
stream_peak = tracemalloc.get_traced_memory()[1]
tracemalloc.stop()
print("the stream needed less than a tenth:", stream_peak * 10 < list_peak)

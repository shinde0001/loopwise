import tracemalloc

count = int(input())
# The test file: these lines write it. Keep them as they are.
with open("trips.txt", "w") as file:
    for n in range(count):
        file.write(f"{n % 12},{n % 90}\n")

tracemalloc.start()
total = 0
with open("trips.txt") as file:
    for line in file:
        total += int(line.split(",")[1])
peak = tracemalloc.get_traced_memory()[1]
tracemalloc.stop()
print("total:", total)
print("under 1 MB:", peak < 1_000_000)

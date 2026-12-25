def rides():
    for n in range(5):
        print("read", n)
        yield (n * 7) % 5


print("start")
print(sorted(rides()))

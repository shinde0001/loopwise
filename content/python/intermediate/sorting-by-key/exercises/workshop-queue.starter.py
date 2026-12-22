n = int(input())
bikes = [input().split(";") for _ in range(n)]

# Which key puts the bikes into the order of the workshop?
print(" ".join([bike[0] for bike in bikes]))

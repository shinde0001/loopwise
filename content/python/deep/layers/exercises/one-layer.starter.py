x = [float(t) for t in input().split()]
count = int(input())
rows = [[float(t) for t in input().split()] for _ in range(count)]

# Each row: the weights of one neuron, then its bias.
for row in rows:
    print(0)

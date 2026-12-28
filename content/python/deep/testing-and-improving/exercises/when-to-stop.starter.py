count = int(input())
rows = [input().split() for _ in range(count)]

# each row: epochs, training loss, validation loss
print(rows[-1][0])

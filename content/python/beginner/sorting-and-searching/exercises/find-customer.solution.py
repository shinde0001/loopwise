count = int(input())
queue = []
for number in range(count):
    queue.append(input())
wanted = input()

if wanted in queue:
    ahead = queue.index(wanted)
    print(f"{wanted} is number {ahead + 1}, with {ahead} ahead")
else:
    print(f"{wanted} is not in the queue")

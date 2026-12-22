def join_queue(name, queue=None):
    if queue is None:
        queue = []
    queue.append(name)
    return queue


harbour = join_queue(input())
market = join_queue(input())
join_queue(input(), harbour)
print("Harbour:", harbour)
print("Market:", market)

import math


def norm(numbers):
    mean = sum(numbers) / len(numbers)
    spread = math.sqrt(sum((n - mean) ** 2 for n in numbers) / len(numbers))
    return [(n - mean) / spread for n in numbers]


came_in = [1.0, 3.0]
from_attention = [2.0, 0.0]
added = [a + b for a, b in zip(came_in, from_attention)]
print("added:   ", added)
print("evened:  ", norm([4.0, 8.0]), "for [4, 8]")

hidden = [max(2 * came_in[0] - came_in[1], 0), max(came_in[1] - came_in[0], 0)]
out = [hidden[0] + hidden[1], hidden[1]]
after = [a + b for a, b in zip(came_in, out)]
print("hidden:  ", hidden)
print("added:   ", after)
print("evened:  ", norm(after))

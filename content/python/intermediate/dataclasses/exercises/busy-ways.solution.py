from dataclasses import dataclass


@dataclass(frozen=True)
class Way:
    start: str
    goal: str

    def back(self):
        return Way(self.goal, self.start)


counts = {}
count = int(input())
for i in range(count):
    start, goal = input().split(";")
    way = Way(start, goal)
    counts[way] = counts.get(way, 0) + 1

for way, there in counts.items():
    print(f"{way.start} to {way.goal}: {there}, back: {counts.get(way.back(), 0)}")

from dataclasses import dataclass


@dataclass
class Way:
    start: str
    goal: str


counts = {}
count = int(input())
for i in range(count):
    start, goal = input().split(";")
    way = Way(start, goal)
    print(way)

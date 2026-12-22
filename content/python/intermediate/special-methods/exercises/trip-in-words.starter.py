class Trip:
    def __init__(self, start, goal, minutes):
        self.start = start
        self.goal = goal
        self.minutes = minutes


count = int(input())
for i in range(count):
    start, goal, minutes = input().split(";")
    trip = Trip(start, goal, int(minutes))
    print(trip.start)

class Trip:
    def __init__(self, start, goal, minutes):
        self.start = start
        self.goal = goal
        self.minutes = minutes

    def __str__(self):
        if self.start == self.goal:
            return f"{self.start} and back, {self.minutes} min"
        return f"{self.start} to {self.goal}, {self.minutes} min"


count = int(input())
for i in range(count):
    start, goal, minutes = input().split(";")
    trip = Trip(start, goal, int(minutes))
    print(trip)

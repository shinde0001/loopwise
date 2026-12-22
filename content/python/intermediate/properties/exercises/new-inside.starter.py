class Trip:
    def __init__(self):
        self.minutes = 0

    def add_seconds(self, seconds):
        self.minutes = self.minutes + seconds // 60


# The code below belongs to colleagues. Do not change it.
trip = Trip()
count = int(input())
for i in range(count):
    word, number = input().split()
    if word == "seconds":
        trip.add_seconds(int(number))
    else:
        trip.minutes = int(number)
    print(trip.minutes)

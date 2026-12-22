class Trip:
    def __init__(self):
        self._seconds = 0

    @property
    def minutes(self):
        return self._seconds // 60

    @minutes.setter
    def minutes(self, value):
        self._seconds = value * 60

    def add_seconds(self, seconds):
        self._seconds = self._seconds + seconds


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

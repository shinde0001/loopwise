# Comments from the review:
# - "Booking -3 bikes gives the station 3 more."
# - "An unknown station crashes the program with a KeyError."
# - "The text 'two' crashes the program with a ValueError."
free = {"Park": 3, "Harbour": 1}


def book(station, text):
    count = int(text)
    if count > free[station]:
        return "not enough bikes"
    free[station] -= count
    return f"booked {count}, {free[station]} left"


while True:
    line = input()
    if line == "end":
        break
    station, text = line.split()
    print(book(station, text))

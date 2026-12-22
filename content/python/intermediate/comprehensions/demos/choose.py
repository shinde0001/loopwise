trips = [42, 118, 7, 65]

kinds = ["long" if minutes > 60 else "short" for minutes in trips]
print(kinds)

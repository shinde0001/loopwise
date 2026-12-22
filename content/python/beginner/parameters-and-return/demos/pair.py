def split_minutes(minutes):
    hours = minutes // 60
    rest = minutes % 60
    return hours, rest


h, m = split_minutes(135)
print(h, "h", m, "min")

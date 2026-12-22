lines = ["Park;40", "Museum;8", "Park;25"]

parts = [line.split(";") for line in lines]
minutes = [int(p[1]) for p in parts]
long_ones = [m for m in minutes if m > 10]
print(sum(long_ones))

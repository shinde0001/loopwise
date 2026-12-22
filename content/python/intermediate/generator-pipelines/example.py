lines = ["Park;40", "", "Museum;8", "Park;25"]

filled = (line for line in lines if line != "")
minutes = (int(line.split(";")[1]) for line in filled)
long_ones = (m for m in minutes if m > 10)

print(next(long_ones))
print(sum(long_ones))
print(sum(long_ones))

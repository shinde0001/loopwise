totals = [31, 28, 40, 35, 52, 90, 88, 30, 27, 41, 36, 55, 97, 91]

first_week = totals[:7]
second_week = totals[7:]
weekend = second_week[-2:]

print("First week:", sum(first_week))
print("Second week:", sum(second_week))
print("Last weekend:", weekend)

code = "BIKE-042-N"
number = int(code[5:8])
print("Bike number:", number)

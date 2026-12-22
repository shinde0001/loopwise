def day_total(lines):
    total = 0
    for number, line in enumerate(lines, start=1):
        try:
            total = total + int(line)
        except ValueError:
            print("Stopped in line", number)
            raise
    return total


print("Total:", day_total(["42", "8", "4x"]))

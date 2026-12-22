def share(line):
    parts = line.split(";")
    try:
        cents = int(parts[0])
        people = int(parts[1])
        each = cents // people
    except IndexError:
        return "One value is missing."
    except ValueError:
        return "Only whole numbers, please."
    except ZeroDivisionError:
        return "There is nobody to pay."
    return f"{each} cents each, {cents % people} left"


print(share(input()))

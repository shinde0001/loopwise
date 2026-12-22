def ask_bikes():
    for _ in range(3):
        try:
            bikes = int(input())
        except ValueError:
            print("Please use digits.")
        else:
            if bikes > 0:
                return bikes
            print("At least one bike.")
    return None


bikes = ask_bikes()
if bikes is None:
    print("Please ask at the desk.")
else:
    print("Thank you:", bikes)

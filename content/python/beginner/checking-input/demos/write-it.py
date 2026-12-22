typed = input("How many people are in your group? (1 to 8): ")
typed = typed.strip()

if not typed.isdigit():
    print("Please type a number, for example 3.")
# Your turn: refuse 0, and refuse more than 8.

else:
    people = int(typed)
    print(f"{people} bikes, please wait a moment.")

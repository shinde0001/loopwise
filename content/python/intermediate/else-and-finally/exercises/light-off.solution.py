def look_up(text):
    print("Light on")
    try:
        number = int(text)
        return f"Bike {number}"
    except ValueError:
        return "Not a number"
    finally:
        print("Light off")


print(look_up(input()))

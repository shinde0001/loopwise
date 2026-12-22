def read_bike(text):
    try:
        number = int(text)
    except ValueError:
        return "no number"
    else:
        return f"bike {number}"
    finally:
        print("checked:", text)


print(read_bike("7"))
print(read_bike("x"))

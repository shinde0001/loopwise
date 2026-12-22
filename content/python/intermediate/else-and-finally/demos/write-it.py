answers = ["four", "0", "4"]

for text in answers:
    try:
        bikes = int(text)
    except ValueError:
        print(f"{text}: please use digits")
    else:
        print(bikes, "bikes, thank you")
        break
    finally:
        print("Answer seen:", text)

print("Next customer")

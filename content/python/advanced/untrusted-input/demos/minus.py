stock = {"Park": 5}


def bring_back(station, text):
    stock[station] += int(text)


bring_back("Park", "3")
bring_back("Park", "-40")
print(stock["Park"])

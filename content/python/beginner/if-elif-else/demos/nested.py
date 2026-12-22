minutes = 80
battery = 15

if minutes > 60:
    print("A long trip.")
    if battery < 20:
        print("The battery needs a charge.")
    print("Please check the tyres.")
else:
    print("Nothing to do.")

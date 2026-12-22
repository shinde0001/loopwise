battery = int(input())

if battery < 20:
    print("Charge now")
elif battery < 50:
    print("Charge tonight")
else:
    print("Ready")

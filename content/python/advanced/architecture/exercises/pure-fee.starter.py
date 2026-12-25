while True:
    text = input()
    if text == "end":
        break
    minutes = int(text)
    if minutes <= 30:
        print(minutes, "minutes: free")
    elif minutes > 120:
        print(minutes, "minutes:", (100 + 10 * (minutes - 30)) * 9 // 10, "cents")
    else:
        print(minutes, "minutes:", 100 + 10 * (minutes - 30), "cents")

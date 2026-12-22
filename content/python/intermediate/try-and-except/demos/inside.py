for text in ["42", "4x"]:
    try:
        minutes = int(text)
        print("Read:", minutes)
    except ValueError:
        print("Not a whole number:", text)
print("Finished")

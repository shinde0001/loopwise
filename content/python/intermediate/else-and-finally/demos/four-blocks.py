for text in ["42", "4x"]:
    try:
        minutes = int(text)
    except ValueError:
        print("Cannot read", text)
    else:
        print("Saved:", minutes)
    finally:
        print("Finished with", text)

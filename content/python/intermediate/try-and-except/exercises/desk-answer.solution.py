def answer(text):
    try:
        minutes = int(text)
    except ValueError:
        return "Please type a whole number."
    return f"{minutes * 5} cents"


print(answer(input()))

waiting = ["Mira", "Jo"]
text = "42"
try:
    minutes = int(text)
    waiting.remove("Ana")
    print("Saved:", minutes)
except ValueError:
    print("This is not a number:", text)

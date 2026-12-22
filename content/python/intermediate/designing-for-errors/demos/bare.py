import sys

for text in ["42", "stop", "8"]:
    try:
        if text == "stop":
            sys.exit(0)
        print(int(text))
    except:
        print("Bad text:", text)
print("Still running")

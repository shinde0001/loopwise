import sys

lines = sys.stdin.read().splitlines()
page = lines[0].split()
reply = [w.strip(".,") for w in lines[1].split()]
wrong = [w for w in reply if w.isdigit() and w not in page]
print("hold back: " + " ".join(wrong) if wrong else "show")

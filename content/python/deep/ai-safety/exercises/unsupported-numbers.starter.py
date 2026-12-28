import sys

lines = sys.stdin.read().splitlines()
page = lines[0].split()
reply = [w.strip(".,") for w in lines[1].split()]
# Collect the words of the reply that are numbers (`w.isdigit()`) and are not words of the page.
wrong = []
print("hold back: " + " ".join(wrong) if wrong else "show")

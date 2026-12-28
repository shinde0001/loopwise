smallest = int(input())
groups = []
while True:
    try:
        line = input()
    except EOFError:
        break
    if line.strip():
        name, members, right = line.split()
        groups.append((name, int(members), int(right)))

# A group with fewer members than `smallest` is too small to judge: print "Too few to judge: name".
# Among the other groups find the one with the lowest share of right answers.
# Print "Weakest: name 81%" (percent, no decimals), or "No group to compare" if there is none.

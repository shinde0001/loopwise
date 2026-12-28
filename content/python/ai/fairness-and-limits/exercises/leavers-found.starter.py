count = int(input())
found = {}
left = {}
alarms = {}
stayed = {}

# Read `count` lines: group, answer of the model, true label (1 means left).
# A leaver that the model flagged (answer 1) is "found".
# A member who stayed (true 0) and was flagged is a "false alarm".

# Print each group in alphabetical order:
# "group: found 1 of 2, false alarms 0 of 1"

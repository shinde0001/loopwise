# What a model at work needs, from the lessons of this module. The status is MADE UP for a team.
duties = [
    ("versions written next to every answer", True),
    ("a release test with slices and a gate", True),
    ("monitoring with an alarm", False),
    ("scores cut by group", False),
    ("personal text hidden, logs deleted", True),
    ("attack tests and a person in front of money", False),
]
missing = [name for name, done in duties if not done]
print(len(duties) - len(missing), "of", len(duties), "duties done")
for name in missing:
    print("missing:", name)

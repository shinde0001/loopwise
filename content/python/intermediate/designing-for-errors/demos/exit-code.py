import sys

trips = []
if not trips:
    print("No trips today, so there is no report")
    sys.exit(1)
print("Total:", sum(trips))

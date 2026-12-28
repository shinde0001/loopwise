values = [float(v) for v in input().split()]
centres = [float(v) for v in input().split()]

# Repeat: put every value with its nearest centre, move each centre to the
# mean of its values, and stop when no centre moves.

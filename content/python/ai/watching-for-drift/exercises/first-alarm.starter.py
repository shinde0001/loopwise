lazy = int(input())
scores = [int(n) for n in input().split()]

# Go through the months from the first one. A month is an alarm
# when its right answers are fewer than the lazy answer gets.
# Print "First alarm: month " and the number, or "No alarm".

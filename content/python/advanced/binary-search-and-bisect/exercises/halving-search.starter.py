numbers = [int(part) for part in input().split()]
wanted = int(input())

low = 0
high = len(numbers)
questions = 0
# Halve the part between low and high until it is empty.
print(f"Position {low} after {questions} questions")

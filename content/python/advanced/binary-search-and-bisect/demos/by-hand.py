starts = [600, 605, 615, 630, 644, 650, 700]
wanted = 644

low = 0
high = len(starts)
questions = 0
while low < high:
    middle = (low + high) // 2
    questions += 1
    if starts[middle] < wanted:
        low = middle + 1
    else:
        high = middle

print("Position", low, "after", questions, "questions")

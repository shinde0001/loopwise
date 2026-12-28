guesses = [3, 8, 1, 7]
answers = [3, 1, 1, 7]

right = 0
for i in range(len(answers)):
    if guesses[i] == answers[i]:
        right += 1
print(right, "of", len(answers))

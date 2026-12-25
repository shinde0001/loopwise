rides, questions = input().split()
# The test day: these lines build the data. Keep them as they are.
starts = [(i * 37) % 1440 for i in range(int(rides))]
asks = [((j * 13) % 1380, (j * 13) % 1380 + 60) for j in range(int(questions))]

answers = []
for first, last in asks:
    count = 0
    for minute in starts:
        if first <= minute <= last:
            count += 1
    answers.append(count)
print("first answer:", answers[0])
print("all answers:", sum(answers))

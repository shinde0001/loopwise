rides, questions = input().split()
# The test day: these lines build the data. Keep them as they are.
starts = [(i * 37) % 1440 for i in range(int(rides))]
asks = [((j * 13) % 1380, (j * 13) % 1380 + 60) for j in range(int(questions))]

per_minute = [0] * 1440
for minute in starts:
    per_minute[minute] += 1
before = [0]
for count in per_minute:
    before.append(before[-1] + count)

answers = []
for first, last in asks:
    answers.append(before[last + 1] - before[first])
print("first answer:", answers[0])
print("all answers:", sum(answers))

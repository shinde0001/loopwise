guesses = [int(t) for t in input().split()]
answers = [int(t) for t in input().split()]

right = 0
for guess, answer in zip(guesses, answers):
    if guess == answer:
        right += 1
print(f"{right} of {len(answers)} right")
print(f"accuracy {right / len(answers):.3f}")

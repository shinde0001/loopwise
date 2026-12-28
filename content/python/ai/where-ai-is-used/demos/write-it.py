scores = [97, 3, 55, 91, 12, 48, 99, 8, 72, 5]
really_spam = [1, 0, 1, 0, 0, 0, 1, 0, 1, 0]
high = 90

sent = 0
wrong = 0
for i in range(len(scores)):
    if scores[i] >= high:
        sent += 1
        if really_spam[i] == 0:
            wrong += 1
print(f"sent to spam: {sent}, good messages among them: {wrong}")

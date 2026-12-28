high = int(input())
scores = [int(word) for word in input().split()]
really_spam = [int(word) for word in input().split()]

sent = 0
wrong = 0
for i in range(len(scores)):
    if scores[i] >= high:
        sent += 1
        if really_spam[i] == 0:
            wrong += 1
print(f"Wrongly sent to spam: {wrong} of {sent}")

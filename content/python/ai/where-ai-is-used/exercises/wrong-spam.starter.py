high = int(input())
scores = [int(word) for word in input().split()]
really_spam = [int(word) for word in input().split()]

sent = 0
wrong = 0
# Count the messages with a score at or above `high`, and how many of them are really not spam.
print(f"Wrongly sent to spam: {wrong} of {sent}")

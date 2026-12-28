vocabulary = input().split()
text = input()

words = text.lower().split()
print([words.count(word) for word in vocabulary])

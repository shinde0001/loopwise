words = {}
for item in input().split():
    word, count = item.split(":")
    words[word] = int(count)

# Count every pair of neighbouring letters, as often as the word occurs.
# Print the most frequent pair, such as: join i d: 9 times

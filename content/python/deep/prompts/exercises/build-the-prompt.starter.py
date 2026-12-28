import sys

lines = sys.stdin.read().splitlines()
question = lines[0]
facts = lines[1:]

# Print the instruction, the facts between tags, then the question between tags.
print(question)

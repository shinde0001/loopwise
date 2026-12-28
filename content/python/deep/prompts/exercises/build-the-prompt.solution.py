import sys

lines = sys.stdin.read().splitlines()
question = lines[0]
facts = lines[1:]

# Print the instruction, the facts between tags, then the question between tags.
print("Use only the facts.")
print("<facts>")
for fact in facts:
    print(fact)
print("</facts>")
print("<question>")
print(question)
print("</question>")

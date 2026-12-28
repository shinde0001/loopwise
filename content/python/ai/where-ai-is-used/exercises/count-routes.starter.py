high = int(input())
low = int(input())
scores = [int(word) for word in input().split()]

spam = 0
inbox = 0
person = 0
# Sort each score into one of the three counts.
print(f"spam {spam}, inbox {inbox}, a person {person}")

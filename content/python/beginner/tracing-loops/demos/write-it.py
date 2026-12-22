# This should add the even numbers from 2 to 10.
# 2 + 4 + 6 + 8 + 10 is 30. The program says something else.
total = 0

for n in range(2, 10, 2):
    total += n

print(f"Sum: {total}")

numbers = [int(part) for part in input().split()]
wanted = int(input())

low = 0
high = len(numbers)
questions = 0
while low < high:
    middle = (low + high) // 2
    questions += 1
    if numbers[middle] < wanted:
        low = middle + 1
    else:
        high = middle

if low < len(numbers) and numbers[low] == wanted:
    print(f"Found at position {low} after {questions} questions")
else:
    print(f"Not found, would go to position {low} after {questions} questions")

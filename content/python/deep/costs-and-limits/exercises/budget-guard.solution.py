import sys

lines = sys.stdin.read().splitlines()
budget = int(lines[0])  # millionths of a cent
spent = 0
for line in lines[1:]:
    input_tokens, max_tokens, output_tokens = [int(x) for x in line.split()]
    # Before sending, the worst case must still fit into the budget.
    worst = input_tokens * 200 + max_tokens * 1000
    if spent + worst > budget:
        print("refused")
    else:
        spent += input_tokens * 200 + output_tokens * 1000
        print("sent")

print("Spent:", spent)

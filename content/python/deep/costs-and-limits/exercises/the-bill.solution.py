import sys

total = 0
for line in sys.stdin.read().splitlines():
    input_tokens, output_tokens = line.split()
    # Add the cost of this request, in millionths of a cent.
    total += int(input_tokens) * 200 + int(output_tokens) * 1000

print(f"{total / 1_000_000:.4f} cents")

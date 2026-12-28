# Made-up example prices, in cents for one million tokens.
INPUT_PRICE = 200
OUTPUT_PRICE = 1000


def cost(input_tokens, output_tokens):
    return (input_tokens * INPUT_PRICE + output_tokens * OUTPUT_PRICE) / 1_000_000


one = cost(500, 100)
print(f"One request: {one:.2f} cents")
print(f"1000 a day for 30 days: {one * 1000 * 30:.0f} cents")

total = 0
for turn in range(1, 11):
    history = (turn - 1) * 100
    total += history + 50
print("Input tokens in a chat of 10 turns:", total)

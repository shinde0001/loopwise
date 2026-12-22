first = input()
first_minutes = int(input())
second = input()
second_minutes = int(input())
total = "Total"

print(f"{first:<12}{first_minutes:>6}")
print(f"{second:<12}{second_minutes:>6}")
print("-" * 18)
print(f"{total:<12}{first_minutes + second_minutes:>6}")

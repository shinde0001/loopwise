tries = {"morning": [10, 12, 11], "evening": [14, 15, 13], "noon": [9, 9, 10]}

best_plan = ""
best_total = -1
for plan in sorted(tries):
    total = sum(tries[plan])
    print(plan, total)
    if total > best_total:
        best_total = total
        best_plan = plan
print("best:", best_plan)

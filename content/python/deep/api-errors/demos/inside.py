delay = 1
waited = 0
for attempt in range(1, 6):
    print("try", attempt, "failed")
    if attempt == 5:
        break
    waited += delay
    delay = min(delay * 2, 4)
print("waited in total:", waited)

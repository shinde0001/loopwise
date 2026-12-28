scores = [97, 55, 3, 91]
spam = 0
person = 0
for score in scores:
    if score >= 90:
        spam += 1
    elif score > 10:
        person += 1
print(spam, person)

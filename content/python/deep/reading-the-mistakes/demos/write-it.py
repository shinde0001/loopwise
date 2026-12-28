kept = [(0.9, 273, 4), (0.99, 237, 0), (0.999, 190, 0)]
for limit, right_and_wrong, wrong in kept:
    person = 287 - right_and_wrong
    print(f"limit {limit}: program {right_and_wrong}, wrong {wrong}, person {person}")

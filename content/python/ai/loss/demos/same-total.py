for name, misses in [("A", [1, 1, 1, 1]), ("B", [0, 0, 0, 4])]:
    plain = sum(abs(m) for m in misses)
    loss = sum(m * m for m in misses) / len(misses)
    print(f"Model {name}: sum without the sign {plain}, loss {loss}")

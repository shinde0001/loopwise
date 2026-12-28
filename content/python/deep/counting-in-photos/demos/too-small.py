areas = [16, 1, 16, 2, 16]
for least in [1, 3, 20]:
    print(f"smallest area {least}: {sum(1 for a in areas if a >= least)} parts")

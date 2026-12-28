def precision(tp, fp):
    alarms = tp + fp
    if alarms == 0:
        return None
    return round(tp / alarms, 2)


print("normal:", precision(5, 2))
print("no alarms:", precision(0, 0))

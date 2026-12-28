def check(old_right, new_right, allowed_loss=2):
    lost = old_right - new_right
    return "ok" if lost <= allowed_loss else "BLOCK"


candidates = {
    "divide by brightest": [("Priyanka's photos", 48, 47), ("workshop photos", 16, 27)],
    "times two": [("Priyanka's photos", 48, 36), ("workshop photos", 16, 26)],
}
for name, slices in candidates.items():
    for photos, old, new in slices:
        print(f"{name:20} {photos:18} {old} -> {new}  {check(old, new)}")

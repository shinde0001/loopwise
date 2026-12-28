# The numbers of "Using a model that someone else trained": each way of preparing a photo is a version.
results = {
    ("v1: pixels / 255", "Priyanka's photos"): (48, 60),
    ("v1: pixels / 255", "workshop photos"): (16, 30),
    ("v2: pixels / brightest", "Priyanka's photos"): (47, 60),
    ("v2: pixels / brightest", "workshop photos"): (27, 30),
}
for (version, photos), (right, total) in results.items():
    print(f"{version:24} {photos:18} {right} of {total} = {100 * right // total}%")

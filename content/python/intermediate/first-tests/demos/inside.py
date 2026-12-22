def double(cents):
    return cents * cents


cases = [(0, 0), (2, 4), (7, 14)]
failures = 0
for value, expected in cases:
    actual = double(value)
    if actual != expected:
        failures += 1
        print("FAIL", value, "expected", expected, "got", actual)
print(len(cases) - failures, "passed,", failures, "failed")

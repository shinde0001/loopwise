class LockError(Exception):
    pass


def open_lock(code):
    if len(code) != 4:
        raise LockError(f"a code has 4 digits, not {len(code)}")
    return int(code)


for code in ["2718", "31", "12ab"]:
    try:
        print("Opened with", open_lock(code))
    except LockError as error:
        print("Lock:", error)
    except ValueError:
        print("Only digits, please")

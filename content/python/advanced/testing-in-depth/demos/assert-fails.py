def free_after(free, booked):
    left = free - booked
    assert 0 <= left, f"{booked} booked, only {free} free"
    return left


print(free_after(5, 3))
print(free_after(5, 7))

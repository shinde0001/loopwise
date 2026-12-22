def cancel(booking, *, refund=False):
    print(booking, "refund:", refund)


cancel("B-17")
cancel("B-18", refund=True)
cancel("B-19", True)

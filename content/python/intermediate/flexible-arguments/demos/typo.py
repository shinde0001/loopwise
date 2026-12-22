def price(minutes, **options):
    cents = minutes * 15
    if options.get("member"):
        cents = cents // 2
    return cents


print(price(20, member=True))
print(price(20, membr=True))

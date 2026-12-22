def week(days):
    for day in days:
        yield from day


print(list(week([["Park", "Museum"], [], ["Harbour"]])))

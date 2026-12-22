def retry(times):
    def decorate(func):
        return func

    return decorate


@retry(3)
def read_count():
    return int(input())


count = read_count()
print("count", count)

users = {"ana": "summer24"}


def handle(request):
    if users.get(request["user"]) != request["password"]:
        return "who are you?"
    return "trips of " + request["user"]


print(handle({"user": "ana", "password": "summer24", "ask": "trips"}))
print(handle({"user": "ana", "password": "summer24", "ask": "stations"}))
print(handle({"user": "ana", "password": "summer24", "ask": "bill"}))

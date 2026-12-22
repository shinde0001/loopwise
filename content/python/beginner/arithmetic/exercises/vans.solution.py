bikes = int(input())
places = int(input())

print(f"Full vans: {bikes // places}")
print(f"Bikes left: {bikes % places}")

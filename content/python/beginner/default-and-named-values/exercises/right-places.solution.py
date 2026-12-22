def print_tag(bike, customer, place):
    print(f"Bike {bike} for {customer}, at {place}")


customer = input()
place = input()
bike = input()
print_tag(customer=customer, place=place, bike=bike)

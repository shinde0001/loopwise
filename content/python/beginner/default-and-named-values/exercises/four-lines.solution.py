def make_line(sign="-", length=20):
    return sign * length


sign = input()
length = int(input())
print(make_line())
print(make_line(sign))
print(make_line(length=length))
print(make_line(sign, length))

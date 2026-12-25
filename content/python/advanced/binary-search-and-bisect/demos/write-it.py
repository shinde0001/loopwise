from bisect import bisect_left, bisect_right

ends = [612, 618, 625, 625, 640, 655, 690]

print(bisect_right(ends, 625) - bisect_left(ends, 620), "trips ended between 620 and 625")
print(len(ends) - bisect_right(ends, 650), "trips ended after 650")

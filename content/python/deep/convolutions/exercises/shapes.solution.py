side = int(input())
kernel = int(input())
padding = int(input())

out = side + 2 * padding - kernel + 1
print("conv:", out)
print("pooled:", out // 2)

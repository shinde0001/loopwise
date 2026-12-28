def cosine(a, b):
    dot = 0
    squares_a = 0
    squares_b = 0
    for i in range(len(a)):
        dot += a[i] * b[i]
        squares_a += a[i] * a[i]
        squares_b += b[i] * b[i]
    return dot / (squares_a ** 0.5 * squares_b ** 0.5)


print(cosine([3, 4], [6, 8]))
print(cosine([3, 4], [4, -3]))

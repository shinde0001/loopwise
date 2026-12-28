cut = int(input())
x = [int(word) for word in input().split()]
y = [int(word) for word in input().split()]

wrong = 0
for i in range(len(x)):
    p = 1 if x[i] >= cut else 0
    if p != y[i]:
        wrong += 1
print("Mistakes:", wrong)

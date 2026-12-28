tree = {
    "column": "complaints", "limit": 0,
    "yes": {"column": "rides", "limit": 1, "yes": 1, "no": 0},
    "no": {"column": "complaints", "limit": 2, "yes": 0, "no": 1},
}
months, rides, complaints = [int(v) for v in input().split()]
member = {"months": months, "rides": rides, "complaints": complaints}

node = tree
while isinstance(node, dict):
    answer = member[node["column"]] <= node["limit"]
    print(node["column"], "<=", node["limit"], "->", "yes" if answer else "no")
    node = node["yes"] if answer else node["no"]

print("Answer:", "leaves" if node == 1 else "stays")

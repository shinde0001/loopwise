tree = {
    "column": "complaints", "limit": 0,
    "yes": {"column": "rides", "limit": 1, "yes": 1, "no": 0},
    "no": {"column": "complaints", "limit": 2, "yes": 0, "no": 1},
}
months, rides, complaints = [int(v) for v in input().split()]
member = {"months": months, "rides": rides, "complaints": complaints}

# Walk down the tree. A node with a "column" asks a question.
# A node that is just 0 or 1 is the answer: 1 means leaves, 0 means stays.

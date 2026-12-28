matrix = [[36, 2], [7, 5]]

stayed = matrix[0][0] + matrix[0][1]
left = matrix[1][0] + matrix[1][1]
marked = matrix[0][1] + matrix[1][1]
print("row of the leavers: found", matrix[1][1], "of", left, "-> recall", round(matrix[1][1] / left, 2))
print("column of the marked: right", matrix[1][1], "of", marked, "-> precision", round(matrix[1][1] / marked, 2))
print("row of the stayers: marked", matrix[0][1], "of", stayed, "-> false alarm share", round(matrix[0][1] / stayed, 2))

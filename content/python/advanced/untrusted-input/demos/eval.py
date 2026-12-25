import ast

text = "len('x' * 10)"
print(eval(text))
text = "print('this text could have been any program')"
eval(text)

print(ast.literal_eval("[3, 5, 8]"))
try:
    ast.literal_eval(text)
except ValueError:
    print("literal_eval refused it")

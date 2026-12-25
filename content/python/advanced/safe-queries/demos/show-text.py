for name in ["Noor", "O'Neill"]:
    question = f"SELECT name, credit FROM customers WHERE name = '{name}' ORDER BY name"
    print(question)

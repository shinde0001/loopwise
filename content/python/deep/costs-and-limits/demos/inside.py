history = []
sent = 0
for question in ["Where is my refund?", "How long?", "Thank you"]:
    history.append(question)
    sent += len(history)
    print("This request carries", len(history), "messages")
    history.append("A short reply.")
print("Messages sent in total:", sent)

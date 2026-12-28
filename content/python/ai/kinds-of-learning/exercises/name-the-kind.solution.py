labels = input().strip() == "yes"
rewards = input().strip() == "yes"

if labels:
    print("supervised")
elif rewards:
    print("reinforcement")
else:
    print("unsupervised")

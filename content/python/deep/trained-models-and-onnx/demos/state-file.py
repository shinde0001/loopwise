import torch

torch.manual_seed(0)
net = torch.nn.Sequential(torch.nn.Linear(4, 2), torch.nn.ReLU(), torch.nn.Linear(2, 2))
torch.save(net.state_dict(), "lamp.pt")

saved = torch.load("lamp.pt", weights_only=True)
for name, values in saved.items():
    print(name, tuple(values.shape))

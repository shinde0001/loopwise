import torch
from torch import nn

torch.manual_seed(0)
drop = nn.Dropout(0.5)
x = torch.ones(8)

drop.train()
print(drop(x).tolist())
drop.eval()
print(drop(x).tolist())

import math

import torch
from torch import nn

for share in [1.0, 0.9, 0.5, 0.1, 0.01]:
    print(f"share {share:4}: loss {abs(math.log(share)):.3f}")

scores = torch.tensor([[2.0, 1.0, 0.0]])
for right in [0, 2]:
    loss = nn.CrossEntropyLoss()(scores, torch.tensor([right]))
    print(f"right answer {right}: loss {loss.item():.3f}")

import torch
from torch import nn

inputs, hidden, outputs = [int(t) for t in input().split()]

model = None  # inputs -> hidden -> ReLU -> outputs
print(inputs)

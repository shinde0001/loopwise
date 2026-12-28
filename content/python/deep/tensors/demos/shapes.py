import torch

picture = torch.arange(64).reshape(8, 8)
print(picture.shape, picture[1].tolist())

row = picture.reshape(64)
print(row.shape)

batch = picture.reshape(1, -1)
print(batch.shape)
print(picture.sum().item(), picture.float().mean().item())

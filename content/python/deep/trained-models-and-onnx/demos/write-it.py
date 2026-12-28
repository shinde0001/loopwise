import warnings

import numpy as np
import onnxruntime as ort
import torch

warnings.filterwarnings("ignore")

net = torch.nn.Linear(2, 1)
with torch.no_grad():
    net.weight.copy_(torch.tensor([[2.0, 0.5]]))
    net.bias.copy_(torch.tensor([1.0]))

torch.onnx.export(net, torch.zeros(1, 2), "small.onnx", input_names=["x"], output_names=["p"], dynamo=False)
session = ort.InferenceSession("small.onnx", providers=["CPUExecutionProvider"])

x = np.array([[3.0, 4.0]], dtype=np.float32)
print(session.run(["p"], {"x": x})[0].tolist())

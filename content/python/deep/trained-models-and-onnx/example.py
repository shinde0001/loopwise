import warnings

import numpy as np
import onnx
import onnxruntime as ort
import torch

warnings.filterwarnings("ignore")

net = torch.nn.Sequential(torch.nn.Linear(4, 2), torch.nn.ReLU(), torch.nn.Linear(2, 2))
with torch.no_grad():
    net[0].weight.copy_(torch.tensor([[-1.0, -1.0, 1.0, 1.0], [1.0, 1.0, -1.0, -1.0]]))
    net[0].bias.copy_(torch.tensor([0.0, 0.0]))
    net[2].weight.copy_(torch.tensor([[3.0, 0.0], [0.0, 3.0]]))
    net[2].bias.copy_(torch.tensor([0.0, 1.0]))

blank = torch.zeros(1, 4)
torch.onnx.export(net, blank, "lamp.onnx", input_names=["photo"], output_names=["scores"], dynamo=False)

graph = onnx.load("lamp.onnx").graph
print("steps:", [node.op_type for node in graph.node])

session = ort.InferenceSession("lamp.onnx", providers=["CPUExecutionProvider"])
photo = np.array([[0.1, 0.2, 0.9, 0.8]], dtype=np.float32)
scores = session.run(["scores"], {"photo": photo})[0]
print("file:   ", [round(float(v), 2) for v in scores[0]])
print("PyTorch:", [round(v, 2) for v in net(torch.from_numpy(photo))[0].tolist()])

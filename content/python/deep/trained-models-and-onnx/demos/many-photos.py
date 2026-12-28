import warnings

import numpy as np
import onnxruntime as ort
import torch

warnings.filterwarnings("ignore")
torch.manual_seed(0)
net = torch.nn.Sequential(torch.nn.Linear(4, 2), torch.nn.ReLU(), torch.nn.Linear(2, 2))
torch.onnx.export(
    net,
    torch.zeros(1, 4),
    "lamp.onnx",
    input_names=["photo"],
    output_names=["scores"],
    dynamic_axes={"photo": {0: "count"}, "scores": {0: "count"}},
    dynamo=False,
)
session = ort.InferenceSession("lamp.onnx", providers=["CPUExecutionProvider"])
print("the file expects", session.get_inputs()[0].shape)
for count in [1, 5]:
    photos = np.zeros((count, 4), dtype=np.float32)
    print(count, "photos give scores of shape", session.run(None, {"photo": photos})[0].shape)

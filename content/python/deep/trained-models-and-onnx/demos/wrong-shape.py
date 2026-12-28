import warnings

import numpy as np
import onnxruntime as ort
import torch

warnings.filterwarnings("ignore")
net = torch.nn.Sequential(torch.nn.Linear(4, 2), torch.nn.ReLU(), torch.nn.Linear(2, 2))
torch.onnx.export(net, torch.zeros(1, 4), "lamp.onnx", input_names=["photo"], output_names=["scores"], dynamo=False)
session = ort.InferenceSession("lamp.onnx", providers=["CPUExecutionProvider"])

for count in [4, 3]:
    photo = np.zeros((1, count), dtype=np.float32)
    try:
        session.run(["scores"], {"photo": photo})
        print(count, "numbers: accepted")
    except Exception as error:
        print(count, "numbers: refused,", type(error).__name__)

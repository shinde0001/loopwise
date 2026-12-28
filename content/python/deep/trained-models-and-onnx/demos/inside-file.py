import warnings

import onnx
import torch
from onnx import numpy_helper

warnings.filterwarnings("ignore")
torch.manual_seed(0)
net = torch.nn.Sequential(torch.nn.Linear(4, 2), torch.nn.ReLU(), torch.nn.Linear(2, 2))
torch.onnx.export(net, torch.zeros(1, 4), "lamp.onnx", input_names=["photo"], output_names=["scores"], dynamo=False)

graph = onnx.load("lamp.onnx").graph
for tensor in graph.input:
    print("input ", tensor.name, [d.dim_value for d in tensor.type.tensor_type.shape.dim])
for tensor in graph.output:
    print("output", tensor.name, [d.dim_value for d in tensor.type.tensor_type.shape.dim])
for node in graph.node:
    print("node  ", node.op_type, "reads", len(node.input), "things")
total = 0
for weights in graph.initializer:
    array = numpy_helper.to_array(weights)
    print("weight", weights.name, array.shape)
    total += array.size
print("learned numbers:", total)

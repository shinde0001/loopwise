# file: main.py
import math

import numpy as np
import onnxruntime as ort

import lamp

lamp.build("lamp.onnx")
session = ort.InferenceSession("lamp.onnx", providers=["CPUExecutionProvider"])
words = input().split()

if len(words) != 4:
    print("Need 4 numbers")
else:
    photo = np.array([words], dtype=np.float32)
    scores = session.run(["scores"], {"photo": photo})[0][0]
    powers = [math.exp(float(s)) for s in scores]
    names = ["shines", "dark"]
    best = powers.index(max(powers))
    print(f"{names[best]} {powers[best] / sum(powers):.2f}")
# file: lamp.py
import numpy as np
from onnx import TensorProto, helper, numpy_helper, save


def build(path):
    """Writes the lamp model to a file, the same model as in the lesson."""
    weights = {
        "w1": [[-1, -1, 1, 1], [1, 1, -1, -1]],
        "b1": [0, 0],
        "w2": [[3, 0], [0, 3]],
        "b2": [0, 1],
    }
    stored = [numpy_helper.from_array(np.array(v, dtype=np.float32), n) for n, v in weights.items()]
    nodes = [
        helper.make_node("Gemm", ["photo", "w1", "b1"], ["hidden"], transB=1),
        helper.make_node("Relu", ["hidden"], ["bent"]),
        helper.make_node("Gemm", ["bent", "w2", "b2"], ["scores"], transB=1),
    ]
    photo = helper.make_tensor_value_info("photo", TensorProto.FLOAT, [1, 4])
    scores = helper.make_tensor_value_info("scores", TensorProto.FLOAT, [1, 2])
    graph = helper.make_graph(nodes, "lamp", [photo], [scores], stored)
    save(helper.make_model(graph, opset_imports=[helper.make_opsetid("", 17)], ir_version=9), path)

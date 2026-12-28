# file: main.py
import numpy as np
import onnx
import onnxruntime as ort
from onnx import numpy_helper

import lamp

lamp.build("lamp.onnx")
graph = onnx.load("lamp.onnx").graph
stored = {w.name: numpy_helper.to_array(w).tolist() for w in graph.initializer}
values = {"photo": [float(word) for word in input().split()]}

for node in graph.node:
    numbers = values[node.input[0]]
    if node.op_type == "Relu":
        result = [max(n, 0.0) for n in numbers]
    else:
        result = []
        for row, extra in zip(stored[node.input[1]], stored[node.input[2]]):
            result.append(sum(w * n for w, n in zip(row, numbers)) + extra)
    values[node.output[0]] = result

mine = values["scores"]
print("Mine:", [round(v, 2) for v in mine])

session = ort.InferenceSession("lamp.onnx", providers=["CPUExecutionProvider"])
photo = np.array([values["photo"]], dtype=np.float32)
theirs = session.run(["scores"], {"photo": photo})[0][0]
print("Same:", bool(np.allclose(mine, theirs, atol=0.001)))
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

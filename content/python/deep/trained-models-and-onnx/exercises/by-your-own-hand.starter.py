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

# Go through graph.node. For each node, read values[node.input[0]] and store
# the result under node.output[0]. A Gemm node also names its weights and its bias.

mine = values["scores"]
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

# file: main.py
import warnings

import numpy as np
import onnxruntime as ort
import torch

from bikephotos import take

warnings.filterwarnings("ignore")
torch.manual_seed(0)
photos, answers = take(1, 900)
inputs = torch.tensor(photos.reshape(900, 64) / 255, dtype=torch.float32)
labels = torch.tensor(answers)

net = torch.nn.Sequential(torch.nn.Linear(64, 12), torch.nn.ReLU(), torch.nn.Linear(12, 3))
optimizer = torch.optim.Adam(net.parameters(), lr=0.02)
for epoch in range(200):
    loss = torch.nn.functional.cross_entropy(net(inputs), labels)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()

torch.onnx.export(net, torch.zeros(1, 64), "model.onnx", input_names=["photo"], output_names=["scores"],
                  dynamic_axes={"photo": {0: "count"}, "scores": {0: "count"}}, dynamo=False)

tests, truth = take(2, 60)
session = ort.InferenceSession("model.onnx", providers=["CPUExecutionProvider"])
scores = session.run(None, {"photo": (tests.reshape(60, 64) / 255).astype(np.float32)})[0]
print("learned numbers:", sum(p.numel() for p in net.parameters()))
print("right on new photos:", int((scores.argmax(axis=1) == truth).sum()), "of 60")
# file: bikephotos.py
import numpy as np

NAMES = ["fine", "crack", "dirty"]


def take(seed, count, light=1.0):
    """Made-up 8x8 photos of a frame tube, and the right answer for each."""
    rng = np.random.default_rng(seed)
    photos, answers = [], []
    for i in range(count):
        kind = i % 3
        photo = rng.integers(20, 60, size=(8, 8)).astype(float)
        photo[2:6, :] = rng.integers(180, 240, size=(4, 8))
        if kind == 1:
            column = int(rng.integers(1, 7))
            for row in range(2, 6):
                photo[row, column] = rng.integers(20, 70)
        if kind == 2:
            top = int(rng.integers(2, 5))
            left = int(rng.integers(0, 6))
            photo[top:top + 2, left:left + 3] = rng.integers(90, 130, size=(2, 3))
        photos.append((photo * light).round().astype(int))
        answers.append(kind)
    return np.array(photos), np.array(answers)

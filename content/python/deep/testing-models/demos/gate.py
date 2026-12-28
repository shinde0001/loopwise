# file: main.py
import base64

import numpy as np
import onnxruntime as ort

from bikephotos import NAMES, take

with open("model.txt") as file:
    session = ort.InferenceSession(base64.b64decode(file.read()), providers=["CPUExecutionProvider"])

WAYS = {
    "pixels / 255": lambda flat: flat / 255,
    "pixels / brightest": lambda flat: flat / flat.max(axis=1, keepdims=True),
    "darkest to brightest": lambda flat: (flat - flat.min(axis=1, keepdims=True)) / (flat.max(axis=1, keepdims=True) - flat.min(axis=1, keepdims=True)),
    "pixels / 255 * 2": lambda flat: np.minimum(flat / 255 * 2, 1),
}


def measure(way, seed, count, light=1.0):
    """Returns how many photos are right, and how many cracks were called fine."""
    photos, answers = take(seed, count, light)
    flat = photos.reshape(len(photos), 64)
    scores = session.run(["scores"], {"photo": WAYS[way](flat).astype(np.float32)})[0]
    guesses = scores.argmax(axis=1)
    return int((guesses == answers).sum()), int(((answers == 1) & (guesses == 0)).sum())


SLICES = [("Priyanka's photos", 2, 60, 1.0), ("workshop photos", 3, 30, 0.6)]


def gate(old, new, allowed_loss=2, workshop_floor=24):
    """old and new map a slice name to (right, cracks called fine). Returns the reasons to stop."""
    reasons = []
    for name in old:
        if new[name][0] < old[name][0] - allowed_loss:
            reasons.append(f"{name}: lost {old[name][0] - new[name][0]} photos")
        if new[name][1] > old[name][1]:
            reasons.append(f"{name}: more cracks called fine")
    if new["workshop photos"][0] < workshop_floor:
        reasons.append("workshop photos: below the floor")
    return reasons


def results(way):
    return {name: measure(way, seed, count, light) for name, seed, count, light in SLICES}


old = results("pixels / 255")
for way in list(WAYS)[1:]:
    reasons = gate(old, results(way))
    print(way, "->", "release" if not reasons else "STOP")
    for reason in reasons:
        print("   ", reason)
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
# file: model.txt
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

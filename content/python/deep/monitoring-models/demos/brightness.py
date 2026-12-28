# file: main.py
import numpy as np

from bikephotos import take

train, _ = take(2, 60)
now, _ = take(3, 30, light=0.6)
brightness_train = train.reshape(60, 64).mean(axis=1)
brightness_now = now.reshape(30, 64).mean(axis=1)

mean = brightness_train.mean()
spread = brightness_train.std()
print(f"photos at the start: mean brightness {mean:.1f}, spread {spread:.1f}")
print(f"photos now:          mean brightness {brightness_now.mean():.1f}")
print(f"shift {(brightness_now.mean() - mean) / spread:+.2f} spreads")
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

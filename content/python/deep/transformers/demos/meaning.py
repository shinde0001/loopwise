# file: main.py
import numpy as np

from minilm import block, first_vectors, tokenizer


def meaning(sentence, layers):
    text = tokenizer.encode(sentence)
    x = first_vectors(text.ids)
    for number in range(layers):
        x = block(x, number)
    average = x.mean(axis=0)
    return average / np.linalg.norm(average)


pairs = [
    ("my bike is broken", "my bicycle is damaged"),
    ("my bike is broken", "i want my money back"),
    ("the dog bites the man", "the man bites the dog"),
    ("the lock is open", "the lock is not open"),
]
for a, b in pairs:
    print(f"{meaning(a, 6) @ meaning(b, 6):.2f}  {a} / {b}")
# file: minilm.py
import math

import numpy as np
from safetensors import safe_open
from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
tokenizer.no_padding()
weight = safe_open("/models/minilm/model.safetensors", "np").get_tensor
erf = np.vectorize(math.erf)


def dense(x, name):
    return x @ weight(name + ".weight").T + weight(name + ".bias")


def norm(x, name):
    x = (x - x.mean(axis=1, keepdims=True)) / np.sqrt(x.var(axis=1, keepdims=True) + 1e-12)
    return x * weight(name + ".weight") + weight(name + ".bias")


def attention(x, name):
    parts = []
    for kind in ["query", "key", "value"]:
        made = dense(x, name + ".self." + kind)
        parts.append(made.reshape(len(x), 12, 32).transpose(1, 0, 2))
    query, key, value = parts
    scores = query @ key.transpose(0, 2, 1) / math.sqrt(32)
    shares = np.exp(scores) / np.exp(scores).sum(axis=2, keepdims=True)
    mixed = (shares @ value).transpose(1, 0, 2).reshape(len(x), 384)
    return dense(mixed, name + ".output.dense")


def block(x, number):
    name = f"encoder.layer.{number}."
    x = norm(x + attention(x, name + "attention"), name + "attention.output.LayerNorm")
    hidden = dense(x, name + "intermediate.dense")
    hidden = 0.5 * hidden * (1 + erf(hidden / math.sqrt(2)))
    return norm(x + dense(hidden, name + "output.dense"), name + "output.LayerNorm")


def first_vectors(ids):
    x = (weight("embeddings.word_embeddings.weight")[ids]
         + weight("embeddings.position_embeddings.weight")[:len(ids)]
         + weight("embeddings.token_type_embeddings.weight")[0])
    return norm(x, "embeddings.LayerNorm")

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


def word_vector(sentence, word, layers):
    text = tokenizer.encode(sentence)
    x = first_vectors(text.ids)
    for number in range(layers):
        x = block(x, number)
    vector = x[text.tokens.index(word)]
    return vector / np.linalg.norm(vector)


sentences = ["we sat on the river bank", "i paid money into the bank"]
for layers in [0, 1, 6]:
    river = word_vector(sentences[0], "bank", layers)
    money = word_vector(sentences[1], "bank", layers)
    print(f"after {layers} layers, the two banks: {river @ money:.2f}")

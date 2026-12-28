# file: main.py
from minilm import attention_shares, first_vectors, tokenizer

text = tokenizer.encode("the bank of the river")
shares = attention_shares(first_vectors(text.ids))
print("shape (heads, words, words):", shares.shape)
bank = text.tokens.index("bank")
for head in [2, 4, 10]:
    best = shares[head][bank].argmax()
    print(f"head {head:2}: bank gives {shares[head][bank][best]:.2f} to {text.tokens[best]}")
# file: minilm.py
import numpy as np
from safetensors import safe_open
from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
tokenizer.no_padding()
FILE = safe_open("/models/minilm/model.safetensors", "np")


def weight(name):
    return FILE.get_tensor(name)


def first_vectors(ids):
    """Word row plus position row plus sentence row, then evened out (the next lesson explains)."""
    x = (weight("embeddings.word_embeddings.weight")[ids]
         + weight("embeddings.position_embeddings.weight")[:len(ids)]
         + weight("embeddings.token_type_embeddings.weight")[0])
    x = x - x.mean(axis=1, keepdims=True)
    x = x / np.sqrt((x * x).mean(axis=1, keepdims=True) + 1e-12)
    return x * weight("embeddings.LayerNorm.weight") + weight("embeddings.LayerNorm.bias")


def attention_shares(x):
    """The shares of layer 0 of MiniLM: 12 heads of 32 numbers each."""
    name = "encoder.layer.0.attention.self."
    parts = []
    for kind in ["query", "key"]:
        made = x @ weight(name + kind + ".weight").T + weight(name + kind + ".bias")
        parts.append(made.reshape(len(x), 12, 32).transpose(1, 0, 2))
    query, key = parts
    scores = query @ key.transpose(0, 2, 1) / np.sqrt(32)
    powers = np.exp(scores - scores.max(axis=2, keepdims=True))
    return powers / powers.sum(axis=2, keepdims=True)

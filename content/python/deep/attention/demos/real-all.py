# file: main.py
from minilm import attention_shares, first_vectors, tokenizer

for sentence in ["the bank of the river", "the bank lends money"]:
    text = tokenizer.encode(sentence)
    average = attention_shares(first_vectors(text.ids)).mean(axis=0)
    bank = text.tokens.index("bank")
    print(sentence)
    for token, share in zip(text.tokens, average[bank]):
        print(f"  {token:6} {share:.2f}")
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

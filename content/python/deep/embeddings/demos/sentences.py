import numpy as np
from safetensors import safe_open
from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
with safe_open("/models/minilm/model.safetensors", "np") as file:
    table = file.get_tensor("embeddings.word_embeddings.weight")


def meaning(text):
    ids = tokenizer.encode(text, add_special_tokens=False).ids
    average = table[ids].mean(axis=0)
    return average / np.linalg.norm(average)


tokenizer.no_padding()
pairs = [
    ("my bike is broken", "my bicycle is damaged"),
    ("my bike is broken", "I want my money back"),
    ("the dog bites the man", "the man bites the dog"),
    ("the lock is open", "the lock is not open"),
]
for a, b in pairs:
    print(f"{meaning(a) @ meaning(b):.2f}  {a} / {b}")

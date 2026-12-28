import numpy as np
from safetensors import safe_open
from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
with safe_open("/models/minilm/model.safetensors", "np") as file:
    table = file.get_tensor("embeddings.word_embeddings.weight")


def similarity(a, b):
    va = table[tokenizer.token_to_id(a)]
    vb = table[tokenizer.token_to_id(b)]
    return float(va @ vb / (np.linalg.norm(va) * np.linalg.norm(vb)))


words = input().split()
scores = {}
for word in words:
    others = [similarity(word, other) for other in words if other != word]
    scores[word] = sum(others) / len(others)
odd = min(scores, key=scores.get)
print(f"{odd} {scores[odd]:.2f}")

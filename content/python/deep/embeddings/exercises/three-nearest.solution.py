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


CANDIDATES = ["bicycle", "car", "wheel", "helmet", "money", "cash", "price", "monday",
              "broken", "damaged", "station", "lock", "happy", "angry", "rain"]
word = input().strip()

if tokenizer.token_to_id(word) is None:
    print("not one token")
else:
    ranked = sorted(CANDIDATES, key=lambda c: -similarity(word, c))
    for other in ranked[:3]:
        print(f"{other} {similarity(word, other):.2f}")

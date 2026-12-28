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

# Print the 3 candidates that are most similar to word, one per line, such as: bicycle 0.77
# If word is not one token of the list, print: not one token

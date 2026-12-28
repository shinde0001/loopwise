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


tests = [
    ("bike", "bicycle", "banana"),
    ("money", "cash", "helmet"),
    ("broken", "damaged", "monday"),
    ("monday", "friday", "wheel"),
    ("helmet", "hat", "coin"),
    ("tyre", "tire", "pizza"),
    ("happy", "glad", "unhappy"),
    ("locked", "closed", "unlocked"),
]
passed = 0
for word, near, far in tests:
    good = similarity(word, near) > similarity(word, far)
    passed += good
    if not good:
        print(f"failed: {word} is closer to {far} than to {near}")
print(f"passed {passed} of {len(tests)}")

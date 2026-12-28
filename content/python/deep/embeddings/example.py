import numpy as np
from safetensors import safe_open
from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
with safe_open("/models/minilm/model.safetensors", "np") as file:
    table = file.get_tensor("embeddings.word_embeddings.weight")

print("table:", table.shape)
number = tokenizer.token_to_id("bike")
print("bike is token", number)
print("its first 3 numbers:", [round(float(v), 3) for v in table[number][:3]])


def similarity(a, b):
    va = table[tokenizer.token_to_id(a)]
    vb = table[tokenizer.token_to_id(b)]
    return float(va @ vb / (np.linalg.norm(va) * np.linalg.norm(vb)))


for word in ["bicycle", "car", "banana"]:
    print(f"bike and {word}: {similarity('bike', word):.2f}")

import numpy as np
from safetensors import safe_open
from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
with safe_open("/models/minilm/model.safetensors", "np") as file:
    table = file.get_tensor("embeddings.word_embeddings.weight")

unit = table / np.linalg.norm(table, axis=1, keepdims=True)
for word in ["bike", "broken", "money", "monday", "happy"]:
    scores = unit @ unit[tokenizer.token_to_id(word)]
    best = np.argsort(-scores)[1:4]
    print(f"{word:7}", [f"{tokenizer.id_to_token(int(i))} {scores[i]:.2f}" for i in best])

# file: main.py
import torch
from minilm import embed

pages = [
    "How to report a flat tyre",
    "Getting your money back after a wrong charge",
    "Changing the card you pay with",
    "What to do if a bike is stolen",
    "How to end a ride at a full station",
    "Closing your account",
    "Lost property left in a bike basket",
    "Opening hours of the hire desk",
]
# Each question, with the position of the page that answers it (0 is the first).
tests = [
    ("my wheel has no air", 0),
    ("I was billed twice, I want a refund", 1),
    ("update my payment details", 2),
    ("somebody took the bicycle", 3),
    ("there is no free dock to return it", 4),
    ("I want to stop being a member", 5),
    ("I forgot my bag", 6),
    ("when can I talk to someone", 7),
]


def words(text):
    return set(text.lower().replace(",", "").split())


page_vectors = torch.stack([embed(page) for page in pages])
by_words = 0
by_meaning = 0
for question, right in tests:
    shared = [len(words(question) & words(page)) for page in pages]
    best = max(shared)
    if best > 0 and shared.count(best) == 1 and shared.index(best) == right:
        by_words += 1
    scores = page_vectors @ embed(question)
    found = scores.argmax().item()
    if found == right:
        by_meaning += 1
    else:
        print("Missed:", question)
        print(f"  first: {pages[found]} ({scores[found].item():.2f})")
        print(f"  right: {pages[right]} ({scores[right].item():.2f})")
print(f"Exact words: {by_words} of {len(tests)}")
print(f"Meaning: {by_meaning} of {len(tests)}")
# file: minilm.py
import torch
import torch.nn.functional as F
from safetensors.torch import load_file
from tokenizers import Tokenizer

FOLDER = "/models/minilm"
tokenizer = Tokenizer.from_file(FOLDER + "/tokenizer.json")
tokenizer.no_padding()
w = load_file(FOLDER + "/model.safetensors")


def dense(x, name):
    return x @ w[name + ".weight"].T + w[name + ".bias"]


def norm(x, name):
    return F.layer_norm(x, (384,), w[name + ".weight"], w[name + ".bias"], 1e-12)


def embed(text):
    ids = torch.tensor(tokenizer.encode(text).ids)
    x = (w["embeddings.word_embeddings.weight"][ids]
         + w["embeddings.position_embeddings.weight"][:len(ids)]
         + w["embeddings.token_type_embeddings.weight"][0])
    x = norm(x, "embeddings.LayerNorm")
    for i in range(6):
        layer = f"encoder.layer.{i}."
        q, k, v = [dense(x, layer + "attention.self." + n).view(len(ids), 12, 32).transpose(0, 1)
                   for n in ("query", "key", "value")]
        share = torch.softmax(q @ k.transpose(1, 2) / 32 ** 0.5, dim=2)
        mixed = (share @ v).transpose(0, 1).reshape(len(ids), 384)
        x = norm(x + dense(mixed, layer + "attention.output.dense"), layer + "attention.output.LayerNorm")
        y = F.gelu(dense(x, layer + "intermediate.dense"))
        x = norm(x + dense(y, layer + "output.dense"), layer + "output.LayerNorm")
    meaning = x.mean(dim=0)
    return meaning / meaning.norm()

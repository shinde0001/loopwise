# file: main.py
import torch
import minilm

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


def test(name):
    page_vectors = torch.stack([minilm.embed(page) for page in pages])
    right_answers = 0
    all_scores = []
    for question, right in tests:
        scores = page_vectors @ minilm.embed(question)
        right_answers += scores.argmax().item() == right
        all_scores += scores.tolist()
    print(f"{name}: {right_answers} of {len(tests)} right, "
          f"scores from {min(all_scores):.1f} to {max(all_scores):.1f}")


test("Trained weights")
# Replace every weight with what a model has before training.
torch.manual_seed(0)
for name, table in minilm.w.items():
    if "position_ids" in name:
        continue
    if name.endswith("LayerNorm.weight"):
        minilm.w[name] = torch.ones_like(table)
    elif name.endswith("bias"):
        minilm.w[name] = torch.zeros_like(table)
    else:
        minilm.w[name] = torch.randn_like(table) * 0.02
test("Random weights")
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

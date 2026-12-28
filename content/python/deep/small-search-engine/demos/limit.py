# file: main.py
import torch
from minilm import embed

pages = [
    ("How to report a flat tyre",
     "Open your trip in the app, press Report a problem and choose Flat tyre. Leave the bike at any station."),
    ("Getting your money back after a wrong charge",
     "Open Payments, choose the charge and press Ask for a refund. The money returns in a few days."),
    ("Changing the card you pay with",
     "Open Payments, press Cards and add the new card. Then remove the old one."),
    ("What to do if a bike is stolen",
     "Call the hire desk at once, then tell the police. Keep the trip number."),
    ("How to end a ride at a full station",
     "Use Extra time in the app, and ride to the nearest station with a free dock."),
    ("Closing your account",
     "Open Profile and press Close account. Any open charges must be paid first."),
    ("Lost property left in a bike basket",
     "Tell the hire desk the bike number and the time. Found things are kept for 30 days."),
    ("Opening hours of the hire desk",
     "The hire desk answers calls and visitors every day from 8 in the morning to 6 in the evening."),
]
# Questions for choosing settings. None means: no page answers this.
questions = [
    ("my wheel has no air", 0), ("I was billed twice, I want a refund", 1),
    ("update my payment details", 2), ("somebody took the bicycle", 3),
    ("there is no free dock to return it", 4), ("I want to stop being a member", 5),
    ("I forgot my bag", 6), ("when can I talk to someone", 7),
    ("what is the weather tomorrow", None), ("the chain came off", None),
    ("can I bring my dog", None), ("how old must I be to ride", None),
]
page_vectors = torch.stack([embed(title + ". " + answer) for title, answer in pages])

def measure(limit, results):
    """results holds (best score, was the first page right, has a page)."""
    right = wrong = missed = declined = made_up = 0
    for score, correct, has_page in results:
        answered = score >= limit
        if has_page and not answered:
            missed += 1
        elif has_page and correct:
            right += 1
        elif has_page:
            wrong += 1
        elif answered:
            made_up += 1
        else:
            declined += 1
    return right, wrong, missed, declined, made_up


results = []
for question, page in questions:
    scores = page_vectors @ embed(question)
    results.append((scores.max().item(), scores.argmax().item() == page, page is not None))

print("limit right wrong missed declined made-up")
for limit in [0.1, 0.2, 0.25, 0.3]:
    right, wrong, missed, declined, made_up = measure(limit, results)
    print(f"{limit:5.2f} {right:5} {wrong:5} {missed:6} {declined:8} {made_up:7}")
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

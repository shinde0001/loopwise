# file: main.py
import torch

from minilm import embed

pages = [
    "How to report a flat tyre. Open your trip in the app, press Report a problem and choose Flat tyre. Leave the bike at any station.",
    "Getting your money back after a wrong charge. Open Payments, choose the charge and press Ask for a refund. The money returns in a few days.",
    "Changing the card you pay with. Open Payments, press Cards and add the new card. Then remove the old one.",
    "What to do if a bike is stolen. Call the hire desk at once, then tell the police. Keep the trip number.",
    "How to end a ride at a full station. Use Extra time in the app, and ride to the nearest station with a free dock.",
    "Closing your account. Open Profile and press Close account. Any open charges must be paid first.",
    "Lost property left in a bike basket. Tell the hire desk the bike number and the time. Found things are kept for 30 days.",
    "Opening hours of the hire desk. The hire desk answers calls and visitors every day from 8 in the morning to 6 in the evening.",
]
# The same eight questions, written two ways. The second group is written by us as
# a person might write who is still learning English. Page number i is right for question i.
groups = {
    "plain English": [
        "my wheel has no air", "I was billed twice, I want a refund", "update my payment details",
        "somebody took the bicycle", "there is no free dock to return it", "I want to stop being a member",
        "I forgot my bag", "when can I talk to someone",
    ],
    "learner English": [
        "my wheal no have air", "I pay two time, give money back please", "I change my card for pay",
        "bicycle was take by other person", "no place for put bike back", "I not want be member more",
        "I forget bag in bike", "what hour I can call you",
    ],
}
LIMIT = 0.2  # below this best score the help box declines
page_vectors = torch.stack([embed(text) for text in pages])

for name, questions in groups.items():
    right = declined = wrong = 0
    for number, question in enumerate(questions):
        scores = page_vectors @ embed(question)
        if scores.max().item() < LIMIT:
            declined += 1
        elif scores.argmax().item() == number:
            right += 1
        else:
            wrong += 1
    print(f"{name:16} right {right}, declined {declined}, wrong page shown {wrong}")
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

from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
tokenizer.no_padding()
tokenizer.no_truncation()

messages = {
    "English": "The lock of my bike does not open.",
    "names and codes": "Priyanka, station Kx7Q-204 rejects card 99812.",
    "German": "Mein Fahrradschloss geht nicht auf.",
    "emoji": "bike broken 😡😡",
}
for label, text in messages.items():
    result = tokenizer.encode(text, add_special_tokens=False)
    words = len(text.split())
    print(f"{label:15} {words} words, {len(result.tokens):2} tokens, {result.tokens.count('[UNK]')} unknown")

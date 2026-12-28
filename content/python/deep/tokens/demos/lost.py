from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
tokenizer.no_padding()
tokenizer.no_truncation()

for text in ["BIKE Bike bike", "café", "😀", "I can't unlock it!"]:
    ids = tokenizer.encode(text).ids
    print(repr(text), "->", repr(tokenizer.decode(ids, skip_special_tokens=False)))

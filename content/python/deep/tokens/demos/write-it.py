from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
tokenizer.no_padding()
tokenizer.no_truncation()

text = "My electric bike's battery is overcharged."
result = tokenizer.encode(text)
print(result.tokens)
print(len(result.tokens), "tokens,", len(text.split()), "words")

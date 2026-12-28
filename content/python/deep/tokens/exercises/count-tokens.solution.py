from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
tokenizer.no_padding()
tokenizer.no_truncation()

message = input()
tokens = tokenizer.encode(message, add_special_tokens=False).tokens
print(" ".join(tokens))
print(f"{len(tokens)} tokens")

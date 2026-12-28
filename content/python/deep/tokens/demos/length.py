from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
tokenizer.no_padding()

long_message = "bike " * 200
print("kept by this tokenizer:", len(tokenizer.encode(long_message).ids))
tokenizer.no_truncation()
print("without the limit:     ", len(tokenizer.encode(long_message).ids))

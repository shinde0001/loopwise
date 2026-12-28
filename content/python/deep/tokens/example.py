from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
tokenizer.no_padding()
tokenizer.no_truncation()

for message in ["My bike is broken.", "The kickstand is loose!", "My e-bike 😀"]:
    result = tokenizer.encode(message)
    print(result.tokens)
    print(result.ids)

print("tokens in the list:", tokenizer.get_vocab_size())
back = tokenizer.decode(tokenizer.encode("I can't unlock it!").ids)
print(back)

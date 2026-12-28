from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
tokenizer.no_padding()
tokenizer.no_truncation()

message = input()
# Print the tokens of the message with a space between them, then the number of tokens.
print(message.split())

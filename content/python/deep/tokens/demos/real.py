from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("/models/minilm/tokenizer.json")
tokenizer.no_padding()
tokenizer.no_truncation()

for word in ["rideable", "handlebars", "tyre", "tire", "unhelmeted", "ebike", "kickstand", "Priyanka", "xqzvkt", "2026"]:
    print(f"{word:11}", tokenizer.encode(word, add_special_tokens=False).tokens)

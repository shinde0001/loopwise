use std::io::Read;

const WORDS: [&str; 5] = ["unknown", "the", "card", "machine", "is"];

fn id_of(word: &str) -> usize {
    for i in 1..WORDS.len() {
        if WORDS[i] == word {
            return i;
        }
    }
    WORDS.len()
}

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    for word in text.split_whitespace() {
        println!("{}", id_of(word));
    }
}

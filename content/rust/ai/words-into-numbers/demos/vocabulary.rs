use std::collections::BTreeSet;

fn main() {
    let notes = ["Rain school trip", "school festival", "rain rain trip"];
    let mut vocabulary = BTreeSet::new();
    for note in notes {
        for word in note.to_lowercase().split_whitespace() {
            vocabulary.insert(word.to_string());
        }
    }
    println!("{} words: {:?}", vocabulary.len(), vocabulary);
}

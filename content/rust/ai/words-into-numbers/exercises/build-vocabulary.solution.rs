use std::collections::BTreeSet;
use std::io::{self, BufRead};

fn main() {
    let mut notes: Vec<String> = Vec::new();
    let mut words = BTreeSet::new();
    for line in io::stdin().lock().lines() {
        let line = line.unwrap().to_lowercase();
        for word in line.split_whitespace() {
            words.insert(word.to_string());
        }
        notes.push(line);
    }
    let vocabulary: Vec<String> = words.into_iter().collect();
    println!("vocabulary: {}", vocabulary.join(" "));
    println!("size: {}", vocabulary.len());
    for note in &notes {
        let counts: Vec<String> = vocabulary
            .iter()
            .map(|v| note.split_whitespace().filter(|w| w == v).count().to_string())
            .collect();
        println!("{}", counts.join(" "));
    }
}

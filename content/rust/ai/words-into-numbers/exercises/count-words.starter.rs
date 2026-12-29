use std::io::{self, BufRead};

const VOCABULARY: [&str; 5] = ["rain", "school", "trip", "festival", "strike"];

fn main() {
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let words = line.split_whitespace().count();
        let counts = vec![0; VOCABULARY.len()];
        let text: Vec<String> = counts.iter().map(|n: &usize| n.to_string()).collect();
        println!("{} ({} words)", text.join(" "), words);
    }
}

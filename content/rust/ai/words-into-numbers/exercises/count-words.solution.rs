use std::io::{self, BufRead};

const VOCABULARY: [&str; 5] = ["rain", "school", "trip", "festival", "strike"];

fn main() {
    for line in io::stdin().lock().lines() {
        let line = line.unwrap().to_lowercase();
        let mut counts = vec![0; VOCABULARY.len()];
        for word in line.split_whitespace() {
            if let Some(place) = VOCABULARY.iter().position(|&v| v == word) {
                counts[place] += 1;
            }
        }
        let text: Vec<String> = counts.iter().map(|n| n.to_string()).collect();
        println!("{}", text.join(" "));
    }
}

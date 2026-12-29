use std::io::{self, BufRead};

fn main() {
    let mut notes: Vec<String> = Vec::new();
    for line in io::stdin().lock().lines() {
        notes.push(line.unwrap().to_lowercase());
    }
    println!("vocabulary:");
    println!("size: {}", notes.len());
}

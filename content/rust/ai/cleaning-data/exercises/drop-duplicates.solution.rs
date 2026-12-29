use std::collections::BTreeSet;
use std::io::{self, BufRead};

fn main() {
    let mut seen = BTreeSet::new();
    let mut duplicates = 0;
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.split(',').collect();
        let key = (parts[0].trim().to_string(), parts[1].trim().to_lowercase());
        if seen.insert(key) {
            println!("{}", line);
        } else {
            duplicates += 1;
        }
    }
    println!("duplicates: {}", duplicates);
}

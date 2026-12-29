use std::io::{self, BufRead};

const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

fn main() {
    for line in io::stdin().lock().lines() {
        let name = line.unwrap();
        println!("{} {}", name.trim(), PORTS.len());
    }
}

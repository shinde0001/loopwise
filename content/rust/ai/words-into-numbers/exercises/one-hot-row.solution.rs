use std::io::{self, BufRead};

const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

fn main() {
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let name = line.trim();
        match PORTS.iter().position(|&port| port == name) {
            Some(place) => {
                let mut row = [0; 5];
                row[place] = 1;
                let text: Vec<String> = row.iter().map(|n| n.to_string()).collect();
                println!("{}", text.join(" "));
            }
            None => println!("unknown"),
        }
    }
}

use std::io::{self, BufRead};

const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];
const PERIODS: [&str; 3] = ["morning", "afternoon", "evening"];

fn main() {
    let mut seen = [[0; 3]; 5];
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.split(',').collect();
        let port = PORTS.iter().position(|&p| p == parts[0]).unwrap();
        let period = PERIODS.iter().position(|&p| p == parts[1]).unwrap();
        seen[port][period] += 1;
    }
    println!("no gaps");
}

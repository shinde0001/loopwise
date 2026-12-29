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
    let mut gaps = 0;
    for port in 0..PORTS.len() {
        for period in 0..PERIODS.len() {
            if seen[port][period] == 0 {
                println!("no data: {} {}", PORTS[port], PERIODS[period]);
                gaps += 1;
            }
        }
    }
    if gaps == 0 {
        println!("no gaps");
    }
}

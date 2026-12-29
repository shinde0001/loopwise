use std::io::{self, BufRead};

const PERIODS: [&str; 3] = ["morning", "afternoon", "evening"];

fn main() {
    let mut seen = [0; 3];
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.split(',').collect();
        if let Some(period) = PERIODS.iter().position(|&p| p == parts[1]) {
            seen[period] += 1;
        }
    }
    for period in 0..PERIODS.len() {
        println!("{}: {}", PERIODS[period], seen[period]);
    }
}

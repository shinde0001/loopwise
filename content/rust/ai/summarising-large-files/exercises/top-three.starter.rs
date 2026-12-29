use std::io::{self, BufRead};

fn main() {
    let mut best: Vec<(u32, u32)> = Vec::new();
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.split(',').collect();
        let day: u32 = parts[0].trim().parse().unwrap();
        let tickets: u32 = parts[1].trim().parse().unwrap();
        best.push((day, tickets));
    }
    for (place, (day, tickets)) in best.iter().enumerate() {
        println!("top {}: day {}, {} tickets", place + 1, day, tickets);
    }
}

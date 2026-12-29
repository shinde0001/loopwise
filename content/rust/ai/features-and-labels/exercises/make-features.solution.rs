use std::io::{self, BufRead};

fn main() {
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.trim().split(',').collect();
        let booked: f64 = parts[0].parse().unwrap();
        let windy = if parts[1] == "yes" { 1.0 } else { 0.0 };
        let weekend = if parts[2] == "Sat" || parts[2] == "Sun" { 1.0 } else { 0.0 };
        println!("x = [{:.2}, {:.2}, {:.2}]", booked / 100.0, windy, weekend);
    }
}

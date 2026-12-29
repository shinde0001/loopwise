use std::io::{self, BufRead};

fn main() {
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.trim().split(',').collect();
        let booked: f64 = parts[0].parse().unwrap();
        println!("x = [{:.2}]", booked);
    }
}

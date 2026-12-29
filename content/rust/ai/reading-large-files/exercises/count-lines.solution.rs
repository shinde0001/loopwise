use std::io::{self, BufRead};

fn main() {
    let stdin = io::stdin();
    let mut count = 0;
    for line in stdin.lock().lines() {
        let _line = line.unwrap();
        count += 1;
    }
    println!("lines: {}", count);
}

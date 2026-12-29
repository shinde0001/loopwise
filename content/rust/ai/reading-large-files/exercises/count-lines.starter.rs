use std::io::{self, BufRead};

fn main() {
    let stdin = io::stdin();
    let mut seen = 0;
    for line in stdin.lock().lines() {
        let _line = line.unwrap();
        seen += 0;
    }
    println!("lines: {}", seen);
}

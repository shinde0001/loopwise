use std::io::{self, BufRead};

fn main() {
    let mut count = 0;
    for line in io::stdin().lock().lines() {
        let _line = line.unwrap();
        count += 1;
    }
    println!("features per example: 0");
    println!("full: 0 of {}", count);
}

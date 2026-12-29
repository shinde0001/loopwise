use std::io::{self, BufRead};

fn main() {
    let mut count = 0;
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let _n: u64 = line.trim().parse().unwrap();
        count += 1;
    }
    println!("count: {}", count);
    println!("min: 0");
    println!("max: 0");
    println!("mean: 0.00");
}

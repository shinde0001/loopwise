use std::io::{self, BufRead};

fn main() {
    let mut count = 0;
    let mut sum = 0;
    let mut smallest = u64::MAX;
    let mut largest = 0;
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let n: u64 = line.trim().parse().unwrap();
        count += 1;
        sum += n;
        smallest = smallest.min(n);
        largest = largest.max(n);
    }
    println!("count: {}", count);
    println!("min: {}", smallest);
    println!("max: {}", largest);
    println!("mean: {:.2}", sum as f64 / count as f64);
}

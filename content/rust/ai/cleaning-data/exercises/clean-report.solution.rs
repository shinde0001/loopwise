use std::collections::BTreeSet;
use std::io::{self, BufRead};

fn main() {
    let mut seen = BTreeSet::new();
    let mut kept: Vec<i64> = Vec::new();
    let (mut missing, mut not_numbers, mut impossible, mut duplicates) = (0, 0, 0, 0);
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.split(',').collect();
        let text = parts[2].trim();
        if text.is_empty() {
            missing += 1;
            continue;
        }
        let n: i64 = match text.parse() {
            Ok(n) => n,
            Err(_) => {
                not_numbers += 1;
                continue;
            }
        };
        if !(0..=400).contains(&n) {
            impossible += 1;
            continue;
        }
        if seen.insert((parts[0].to_string(), parts[1].to_string())) {
            kept.push(n);
        } else {
            duplicates += 1;
        }
    }
    println!("kept: {}", kept.len());
    println!("missing: {}", missing);
    println!("not numbers: {}", not_numbers);
    println!("impossible: {}", impossible);
    println!("duplicates: {}", duplicates);
    if kept.is_empty() {
        println!("mean: none");
    } else {
        let sum: i64 = kept.iter().sum();
        println!("mean: {:.1}", sum as f64 / kept.len() as f64);
    }
}

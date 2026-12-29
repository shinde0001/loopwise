use std::io::{self, Read};

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<usize>().unwrap());
    let n = numbers.next().unwrap();
    let mut right = 0;
    let mut faults = 0;
    let mut found = 0;
    for _ in 0..n {
        let y = numbers.next().unwrap();
        let p = numbers.next().unwrap();
        if y == p {
            right += 1;
        }
        if y == 1 {
            faults += 1;
            if p == 1 {
                found += 1;
            }
        }
    }
    let lazy = (n - faults).max(faults);
    println!("Model: {} of {}", right, n);
    println!("Lazy: {} of {}", lazy, n);
    println!("Faults found: {} of {}", found, faults);
    if right > lazy {
        println!("Better than lazy");
    } else {
        println!("Not better than lazy");
    }
}

use std::io::{self, Read};

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<usize>().unwrap());
    let n = numbers.next().unwrap();
    let digits = [0, 1, 7];
    let mut counts = [0usize; 3];
    for _ in 0..n {
        let label = numbers.next().unwrap();
        for d in 0..3 {
            if digits[d] == label {
                counts[d] += 1;
            }
        }
    }
    let mut best = 0;
    for d in 1..3 {
        if counts[d] >= counts[best] {
            best = d;
        }
    }
    println!("Always {}: {:.1}%", digits[best], 100.0 * counts[best] as f64 / n as f64);
}

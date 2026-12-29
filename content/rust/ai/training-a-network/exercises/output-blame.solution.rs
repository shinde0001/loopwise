use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let numbers: Vec<f64> = line
        .split_whitespace()
        .map(|n| n.parse().unwrap())
        .collect();
    let (p, y, outputs) = (numbers[0], numbers[1], numbers[2]);
    let blame = 2.0 * (p - y) / outputs * p * (1.0 - p);
    println!("{:.4}", blame);
}

use std::io::{self, Read};

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let numbers: Vec<u32> = text
        .split_whitespace()
        .map(|t| t.parse().unwrap())
        .collect();
    let digits = [0, 1, 7];
    let mut best = (0, 1);
    for row in 0..3 {
        for column in 0..3 {
            if row != column && numbers[row * 3 + column] > numbers[best.0 * 3 + best.1] {
                best = (row, column);
            }
        }
    }
    let times = numbers[best.0 * 3 + best.1];
    if times == 0 {
        println!("No mistakes");
    } else {
        println!("{} read as {}: {} times", digits[best.0], digits[best.1], times);
    }
}

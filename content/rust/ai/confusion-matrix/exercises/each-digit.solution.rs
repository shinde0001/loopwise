use std::io::{self, Read};

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let numbers: Vec<u32> = text
        .split_whitespace()
        .map(|t| t.parse().unwrap())
        .collect();
    let digits = [0, 1, 7];
    for k in 0..3 {
        let mut row = 0;
        let mut column = 0;
        for j in 0..3 {
            row += numbers[k * 3 + j];
            column += numbers[j * 3 + k];
        }
        let found = numbers[k * 3 + k];
        println!("{}: found {} of {}, right {} of {}", digits[k], found, row, found, column);
    }
}

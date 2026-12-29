use std::io;

fn read_numbers() -> Vec<f64> {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.split_whitespace()
        .map(|n| n.parse().unwrap())
        .collect()
}

fn main() {
    let blames = read_numbers();
    let weights = read_numbers();
    let h = read_numbers()[0];
    let mut sum = 0.0;
    for (blame, weight) in blames.iter().zip(&weights) {
        sum += blame * weight;
    }
    println!("{:.5}", sum * h * (1.0 - h));
}

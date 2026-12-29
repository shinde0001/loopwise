use std::io::{self, Read};

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<f64>().unwrap());
    let n = numbers.next().unwrap() as usize;
    let mut sum = 0.0;
    for _ in 0..n {
        let p = numbers.next().unwrap();
        let y = numbers.next().unwrap();
        sum += (p - y).abs();
    }
    println!("MAE: {:.2} metres", sum / n as f64);
}

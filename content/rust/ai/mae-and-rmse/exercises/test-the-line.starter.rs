use std::io::{self, Read};

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<f64>().unwrap());
    let weight = numbers.next().unwrap();
    let bias = numbers.next().unwrap();
    let n = numbers.next().unwrap() as usize;
    let mut plain = 0.0;
    let mut squared = 0.0;
    for _ in 0..n {
        let x = numbers.next().unwrap();
        let y = numbers.next().unwrap();
        let miss = weight * x + bias - y;
        plain += miss.abs();
        squared += (miss * miss).sqrt();
    }
    println!("MAE: {:.2}", plain / n as f64);
    println!("RMSE: {:.2}", squared / n as f64);
}

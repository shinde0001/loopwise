use std::io;

fn sigmoid(z: f64) -> f64 {
    1.0 / (1.0 + (-z).exp())
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let x: Vec<f64> = line
        .split_whitespace()
        .map(|n| n.parse().unwrap())
        .collect();
    let weights = [1.0, 2.0];
    let _bias = -3.5;
    let mut z = 0.0;
    for (w, x) in weights.iter().zip(&x) {
        z += w * x;
    }
    let p = sigmoid(z);
    let answer = if p > 0.5 { "second boat" } else { "wait" };
    println!("z = {:.1}, p = {:.2}, {}", z, p, answer);
}

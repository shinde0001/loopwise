fn sigmoid(z: f64) -> f64 {
    1.0 / (1.0 + (-z).exp())
}

fn main() {
    let a = sigmoid(0.0);
    let b = sigmoid(0.01);
    println!("sigmoid of 0:    {:.4}", a);
    println!("sigmoid of 0.01: {:.4}", b);
    println!("change per unit: {:.2}", (b - a) / 0.01);
    for p in [0.5, 0.9, 0.99] {
        println!("p = {:.2}: slope p * (1 - p) = {:.4}", p, p * (1.0 - p));
    }
}

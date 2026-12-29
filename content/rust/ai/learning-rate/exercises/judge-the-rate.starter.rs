use std::io;

const X: [f64; 4] = [1.0, 2.0, 3.0, 4.0];
const Y: [f64; 4] = [3.0, 5.0, 7.0, 9.0];

fn loss_of(weight: f64, bias: f64) -> f64 {
    let mut sum = 0.0;
    for (x, y) in X.iter().zip(Y.iter()) {
        let miss = weight * x + bias - y;
        sum += miss * miss;
    }
    sum / X.len() as f64
}

fn slopes(weight: f64, bias: f64) -> (f64, f64) {
    let mut weight_slope = 0.0;
    let mut bias_slope = 0.0;
    for (x, y) in X.iter().zip(Y.iter()) {
        let miss = weight * x + bias - y;
        weight_slope += 2.0 * miss * x / X.len() as f64;
        bias_slope += 2.0 * miss / X.len() as f64;
    }
    (weight_slope, bias_slope)
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

fn main() {
    let rate: f64 = read_line().parse().unwrap();
    let mut weight = 0.0;
    let mut bias = 0.0;
    for _ in 0..20 {
        let (weight_slope, bias_slope) = slopes(weight, bias);
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
    let loss = loss_of(weight, bias);
    // Print one of: too big, too small, good.
    if loss > 41.0 {
        println!("too big");
    } else if loss > 1.0 {
        println!("too small");
    } else {
        println!("good");
    }
}

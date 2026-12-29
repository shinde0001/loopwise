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
    let line = read_line();
    let mut parts = line.split_whitespace();
    let mut rate: f64 = parts.next().unwrap().parse().unwrap();
    let tries: u32 = parts.next().unwrap().parse().unwrap();
    let mut weight = 0.0;
    let mut bias = 0.0;
    for _ in 0..tries {
        let (weight_slope, bias_slope) = slopes(weight, bias);
        let new_weight = weight - rate * weight_slope;
        let new_bias = bias - rate * bias_slope;
        if loss_of(new_weight, new_bias) < loss_of(weight, bias) {
            weight = new_weight;
            bias = new_bias;
        } else {
            rate /= 2.0;
        }
    }
    println!(
        "rate {:.4} weight {:.2} bias {:.2} loss {:.3}",
        rate,
        weight,
        bias,
        loss_of(weight, bias)
    );
}

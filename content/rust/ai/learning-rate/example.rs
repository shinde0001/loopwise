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

fn train(rate: f64, steps: u32) -> f64 {
    let mut weight = 0.0;
    let mut bias = 0.0;
    for _ in 0..steps {
        let mut weight_slope = 0.0;
        let mut bias_slope = 0.0;
        for (x, y) in X.iter().zip(Y.iter()) {
            let miss = weight * x + bias - y;
            weight_slope += 2.0 * miss * x / X.len() as f64;
            bias_slope += 2.0 * miss / X.len() as f64;
        }
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
    loss_of(weight, bias)
}

fn main() {
    let rates = [0.001, 0.01, 0.05, 0.1, 0.12, 0.15];
    println!("no training: loss {:.3}", train(0.0, 0));
    for rate in rates {
        println!("rate {:.3}: loss {:.3}", rate, train(rate, 10));
    }
}

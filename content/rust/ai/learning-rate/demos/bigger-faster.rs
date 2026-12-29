const X: [f64; 4] = [1.0, 2.0, 3.0, 4.0];
const Y: [f64; 4] = [3.0, 5.0, 7.0, 9.0];

fn steps_needed(rate: f64) -> Option<u32> {
    let mut weight = 0.0;
    let mut bias = 0.0;
    for step in 0..=1000 {
        let mut weight_slope = 0.0;
        let mut bias_slope = 0.0;
        let mut loss = 0.0;
        for (x, y) in X.iter().zip(Y.iter()) {
            let miss = weight * x + bias - y;
            weight_slope += 2.0 * miss * x / 4.0;
            bias_slope += 2.0 * miss / 4.0;
            loss += miss * miss / 4.0;
        }
        if loss < 0.1 {
            return Some(step);
        }
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
    None
}

fn main() {
    for rate in [0.001, 0.01, 0.05, 0.1, 0.12] {
        match steps_needed(rate) {
            Some(steps) => println!("rate {:.3}: {} steps", rate, steps),
            None => println!("rate {:.3}: not in 1000 steps", rate),
        }
    }
}

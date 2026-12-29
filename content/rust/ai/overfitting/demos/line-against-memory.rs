const DAYS: usize = 12;

const TRAIN_X: [f32; DAYS] = [1.03, 1.41, 2.12, 2.42, 3.06, 3.68, 4.01, 4.36, 4.93, 5.23, 5.71, 6.12];
const TRAIN_Y: [f32; DAYS] = [3.3, 5.1, 7.6, 4.7, 4.6, 9.0, 9.5, 10.0, 10.5, 10.5, 13.7, 13.3];
const VALID_X: [f32; DAYS] = [1.49, 1.92, 2.40, 3.11, 3.44, 3.97, 4.31, 4.74, 5.08, 5.42, 5.78, 6.47];
const VALID_Y: [f32; DAYS] = [5.6, 3.5, 6.7, 6.4, 8.6, 9.5, 8.7, 9.7, 11.9, 11.9, 11.8, 15.2];

fn loss(x: &[f32], y: &[f32], weight: f32, bias: f32) -> f32 {
    let mut sum = 0.0;
    for i in 0..x.len() {
        let miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    sum / x.len() as f32
}

fn main() {
    let mut weight = 0.0;
    let mut bias = 0.0;
    for _epoch in 0..5000 {
        let mut weight_slope = 0.0;
        let mut bias_slope = 0.0;
        for i in 0..DAYS {
            let miss = weight * TRAIN_X[i] + bias - TRAIN_Y[i];
            weight_slope += 2.0 * miss * TRAIN_X[i] / DAYS as f32;
            bias_slope += 2.0 * miss / DAYS as f32;
        }
        weight -= 0.02 * weight_slope;
        bias -= 0.02 * bias_slope;
    }
    println!("p = {:.2} * x + {:.2}", weight, bias);
    println!(
        "training {:.2}, validation {:.2}",
        loss(&TRAIN_X, &TRAIN_Y, weight, bias),
        loss(&VALID_X, &VALID_Y, weight, bias)
    );
}

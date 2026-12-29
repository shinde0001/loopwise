const DAYS: usize = 12;

const TRAIN_X: [f32; DAYS] = [1.03, 1.41, 2.12, 2.42, 3.06, 3.68, 4.01, 4.36, 4.93, 5.23, 5.71, 6.12];
const TRAIN_Y: [f32; DAYS] = [3.3, 5.1, 7.6, 4.7, 4.6, 9.0, 9.5, 10.0, 10.5, 10.5, 13.7, 13.3];
const VALID_X: [f32; DAYS] = [1.49, 1.92, 2.40, 3.11, 3.44, 3.97, 4.31, 4.74, 5.08, 5.42, 5.78, 6.47];
const VALID_Y: [f32; DAYS] = [5.6, 3.5, 6.7, 6.4, 8.6, 9.5, 8.7, 9.7, 11.9, 11.9, 11.8, 15.2];

fn predict(x: f32, k: usize) -> f32 {
    let mut used = [false; DAYS];
    let mut sum = 0.0;
    for _ in 0..k {
        let mut best = DAYS;
        for i in 0..DAYS {
            if !used[i] && (best == DAYS || (TRAIN_X[i] - x).abs() < (TRAIN_X[best] - x).abs()) {
                best = i;
            }
        }
        used[best] = true;
        sum += TRAIN_Y[best];
    }
    sum / k as f32
}

fn loss(x: &[f32], y: &[f32], k: usize) -> f32 {
    let mut sum = 0.0;
    for i in 0..x.len() {
        let miss = predict(x[i], k) - y[i];
        sum += miss * miss;
    }
    sum / x.len() as f32
}

fn main() {
    println!(" k  training  validation");
    for k in [12, 8, 5, 3, 2, 1] {
        println!("{:2} {:9.2} {:11.2}", k, loss(&TRAIN_X, &TRAIN_Y, k), loss(&VALID_X, &VALID_Y, k));
    }
}

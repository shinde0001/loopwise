const X: [f32; 4] = [1.0, 2.0, 3.0, 4.0];
const Y: [f32; 4] = [3.0, 5.0, 7.0, 9.0];

fn loss_of(weight: f32, bias: f32) -> f32 {
    let mut sum = 0.0;
    for i in 0..X.len() {
        let miss = weight * X[i] + bias - Y[i];
        sum += miss * miss;
    }
    sum / 4.0
}

fn direct_slope(weight: f32, bias: f32) -> f32 {
    let mut sum = 0.0;
    for i in 0..X.len() {
        let miss = weight * X[i] + bias - Y[i];
        sum += 2.0 * miss * X[i];
    }
    sum / 4.0
}

fn main() {
    let nudge = 0.01;
    let bias = 1.0;
    for k in 0..=4 {
        let weight = k as f32;
        let felt = (loss_of(weight + nudge, bias) - loss_of(weight, bias)) / nudge;
        println!("weight {}: nudge {:>6.1}, direct {:>6.1}", k, felt, direct_slope(weight, bias));
    }
}

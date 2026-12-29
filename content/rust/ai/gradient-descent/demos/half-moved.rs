const X: [f32; 4] = [1.0, 2.0, 3.0, 4.0];
const Y: [f32; 4] = [3.0, 5.0, 7.0, 9.0];

fn weight_slope(weight: f32, bias: f32) -> f32 {
    let mut sum = 0.0;
    for i in 0..X.len() {
        sum += 2.0 * (weight * X[i] + bias - Y[i]) * X[i];
    }
    sum / 4.0
}

fn bias_slope(weight: f32, bias: f32) -> f32 {
    let mut sum = 0.0;
    for i in 0..X.len() {
        sum += 2.0 * (weight * X[i] + bias - Y[i]);
    }
    sum / 4.0
}

fn main() {
    let mut weight = 0.0;
    let mut bias = 0.0;
    weight -= 0.05 * weight_slope(weight, bias);
    bias -= 0.05 * bias_slope(weight, bias);
    println!("weight {:.2}, bias {:.2}", weight, bias);
}

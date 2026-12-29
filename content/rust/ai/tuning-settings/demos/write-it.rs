const TRAIN_X: [f32; 4] = [1.0, 2.0, 3.0, 4.0];
const TRAIN_Y: [f32; 4] = [3.4, 4.7, 7.3, 8.8];
const CHECK_X: [f32; 2] = [1.5, 3.5];
const CHECK_Y: [f32; 2] = [4.1, 7.9];

fn main() {
    let rate = 0.05;
    let epochs = 50;
    let mut weight = 0.0;
    let mut bias = 0.0;

    for _ in 0..epochs {
        let mut slope_w = 0.0;
        let mut slope_b = 0.0;
        for i in 0..4 {
            let error = weight * TRAIN_X[i] + bias - TRAIN_Y[i];
            slope_w += 2.0 * error * TRAIN_X[i] / 4.0;
            slope_b += 2.0 * error / 4.0;
        }
        weight -= rate * slope_w;
        bias -= rate * slope_b;
    }

    let mut sum = 0.0;
    for i in 0..2 {
        let error = weight * CHECK_X[i] + bias - CHECK_Y[i];
        sum += error * error;
    }
    println!("rate {:.3}, {} epochs: p = {:.2} * x + {:.2}", rate, epochs, weight, bias);
    println!("validation loss {:.3}", sum / 2.0);
}

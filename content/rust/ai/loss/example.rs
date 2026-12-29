const X: [f32; 4] = [1.0, 2.0, 3.0, 4.0];
const Y: [f32; 4] = [3.0, 5.0, 7.0, 9.0];

fn loss_of(weight: f32, bias: f32) -> f32 {
    let mut sum = 0.0;
    for i in 0..X.len() {
        let miss = weight * X[i] + bias - Y[i];
        sum += miss * miss;
    }
    sum / X.len() as f32
}

fn main() {
    let weights = [0.0, 0.0, 2.0, 2.0];
    let biases = [0.0, 6.0, 0.0, 1.0];
    for m in 0..weights.len() {
        println!(
            "weight {:.1} bias {:.1}: loss {:>6.3}",
            weights[m],
            biases[m],
            loss_of(weights[m], biases[m])
        );
    }
}

struct Model {
    mean: f32,
    spread: f32,
    weight: f32,
    bias: f32,
}

fn predict(m: &Model, passengers: f32) -> f32 {
    m.weight * (passengers - m.mean) / m.spread + m.bias
}

// The answers for two inputs were written down right after the training.
fn self_test(m: &Model) -> bool {
    (predict(m, 100.0) - 3.0).abs() < 0.01 && (predict(m, 400.0) - 9.0).abs() < 0.01
}

fn main() {
    let good = Model { mean: 250.0, spread: 100.0, weight: 2.0, bias: 6.0 };
    let swapped = Model { mean: 250.0, spread: 100.0, weight: 6.0, bias: 2.0 };
    println!("good file:    {}", if self_test(&good) { "start" } else { "do not start" });
    println!("swapped file: {}", if self_test(&swapped) { "start" } else { "do not start" });
}

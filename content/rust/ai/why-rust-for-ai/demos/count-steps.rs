fn main() {
    let weights = [0.5f32, -1.0, 2.0, 0.25];
    let inputs = [4.0f32, 3.0, 1.0, 8.0];
    let mut steps = 0;
    let mut total = 0.0;
    for i in 0..weights.len() {
        total += weights[i] * inputs[i];
        steps += 1;
    }
    println!("{} multiplications, result {}", steps, total);
}

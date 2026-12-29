fn main() {
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];
    let (weight, bias) = (0.0, 0.0);
    let loss = x
        .iter()
        .zip(y.iter())
        .map(|(x, y)| (weight * x + bias - y).powi(2))
        .sum::<f32>()
        / x.len() as f32;
    println!("loss {:.3}", loss);
}

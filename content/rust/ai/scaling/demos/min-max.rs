fn main() {
    let train = [28.0, 32.0, 30.0];
    let low = train.iter().cloned().fold(f64::INFINITY, f64::min);
    let high = train.iter().cloned().fold(f64::NEG_INFINITY, f64::max);
    for v in [28.0, 30.0, 32.0, 36.0] {
        println!("{} -> {}", v, (v - low) / (high - low));
    }
}

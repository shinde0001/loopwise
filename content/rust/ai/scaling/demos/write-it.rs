fn main() {
    let passengers = [1000.0, 3000.0, 3000.0, 1000.0];
    let low = passengers.iter().cloned().fold(f64::INFINITY, f64::min);
    let high = passengers.iter().cloned().fold(f64::NEG_INFINITY, f64::max);
    for p in passengers {
        println!("{} -> {}", p, (p - low) / (high - low));
    }
}

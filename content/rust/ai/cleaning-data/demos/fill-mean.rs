fn main() {
    let passengers: [Option<f64>; 5] = [Some(120.0), None, Some(88.0), None, Some(110.0)];
    let known: Vec<f64> = passengers.iter().flatten().copied().collect();
    let mean = known.iter().sum::<f64>() / known.len() as f64;
    let filled: Vec<f64> = passengers.iter().map(|p| p.unwrap_or(mean)).collect();
    println!("mean of the known: {:.1}", mean);
    println!("filled: {:?}", filled);
}

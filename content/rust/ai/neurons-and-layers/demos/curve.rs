fn sigmoid(z: f64) -> f64 {
    1.0 / (1.0 + (-z).exp())
}

fn main() {
    for z in (-6..=6).step_by(2) {
        let p = sigmoid(z as f64);
        let bar = "#".repeat((p * 40.0) as usize);
        println!("z = {:2}  p = {:.3}  {}", z, p, bar);
    }
}

fn main() {
    let weight = 2.0;
    let bias = 6.0;
    let mean = 250.0;
    let spread = 100.0;
    let passengers = 400.0;
    println!("with the scaling:    queue {}", weight * (passengers - mean) / spread + bias);
    println!("without the scaling: queue {}", weight * passengers + bias);
}

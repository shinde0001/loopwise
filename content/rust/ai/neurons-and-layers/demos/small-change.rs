fn main() {
    // The boat neuron for 2 hundred passengers and no holiday: z = 2 * weight - 3.5.
    for weight in [1.0, 1.1, 1.2, 1.3] {
        let z = 2.0 * weight - 3.5;
        let hard = if z > 0.0 { 1 } else { 0 };
        let soft = 1.0 / (1.0 + (-z as f64).exp());
        println!("weight {:.1}: step {}, sigmoid {:.3}", weight, hard, soft);
    }
}

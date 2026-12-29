fn main() {
    let weight = 2.0_f32;
    let bias = 1.0_f32;
    for x in [4.0_f32, 10.0, 100.0] {
        println!("{:>5} passengers: {:>5.1} people", x * 100.0, weight * x + bias);
    }
}

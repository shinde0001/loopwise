fn main() {
    let weight = 0.0_f32;
    let bias = 0.0_f32;
    let x = 4.0_f32;
    println!("For {} passengers: {:.1} people in the queue", x * 100.0, weight * x + bias);
    println!("The program ended without an error.");
}

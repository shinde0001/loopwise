fn step(weights: [f64; 2], bias: f64, a: f64, b: f64) -> u8 {
    if weights[0] * a + weights[1] * b + bias > 0.0 {
        1
    } else {
        0
    }
}

fn main() {
    println!("a b  AND OR");
    for a in [0.0, 1.0] {
        for b in [0.0, 1.0] {
            let and = step([1.0, 1.0], -1.5, a, b);
            let or = step([1.0, 1.0], -0.5, a, b);
            println!("{} {}   {}   {}", a, b, and, or);
        }
    }
}

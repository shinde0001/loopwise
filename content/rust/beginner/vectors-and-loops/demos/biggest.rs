fn main() {
    let fares = vec![450, 250, 900, 300];
    let mut biggest = 0;
    for fare in &fares {
        if *fare > biggest {
            biggest = *fare;
        }
    }
    println!("Biggest: {}", biggest);
}

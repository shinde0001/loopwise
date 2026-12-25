fn main() {
    let mut rounds = 0;
    for _ in 0..5 {
        for _ in 0..4 {
            rounds += 1;
        }
    }
    println!("Inner rounds: {}", rounds);
}

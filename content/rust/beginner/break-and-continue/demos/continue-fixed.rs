fn main() {
    let mut crossing = 0;
    while crossing < 5 {
        crossing += 1;
        if crossing == 3 {
            continue;
        }
        println!("Crossing {}", crossing);
    }
}

fn main() {
    let mut crossing = 1;
    while crossing <= 5 {
        if crossing == 3 {
            continue;
        }
        println!("Crossing {}", crossing);
        crossing += 1;
    }
}

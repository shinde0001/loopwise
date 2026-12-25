fn main() {
    for port in 1..=3 {
        for crossing in 1..=3 {
            if crossing == 2 {
                break;
            }
            println!("Port {}: crossing {}", port, crossing);
        }
    }
}

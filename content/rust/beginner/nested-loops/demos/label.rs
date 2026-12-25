fn main() {
    'ports: for port in 1..=3 {
        for crossing in 1..=3 {
            if port == 2 && crossing == 2 {
                println!("Storm warning");
                break 'ports;
            }
            println!("Port {}: crossing {}", port, crossing);
        }
    }
    println!("Day over");
}

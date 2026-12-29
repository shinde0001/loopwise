const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

fn port_number(name: &str) -> Option<usize> {
    PORTS.iter().position(|&port| port == name)
}

fn main() {
    for name in ["Old Mill", "Ash Bai", "Old Mill "] {
        match port_number(name) {
            Some(n) => println!("{:?} is port number {}", name, n),
            None => println!("{:?} is not a port that we know", name),
        }
    }
}

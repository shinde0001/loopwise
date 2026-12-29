const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

fn one_hot(name: &str) -> Vec<u8> {
    PORTS.iter().map(|&port| u8::from(port == name)).collect()
}

fn main() {
    for name in ["Ash Bay", "Reed Point"] {
        println!("{:<10} -> {:?}", name, one_hot(name));
    }
}

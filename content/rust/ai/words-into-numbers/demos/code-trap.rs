const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

fn main() {
    let weight = 10;
    for (code, port) in PORTS.iter().enumerate() {
        println!("{} has the code {}, the model adds {}", port, code, weight * code);
    }
}

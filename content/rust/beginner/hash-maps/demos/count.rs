use std::collections::HashMap;

fn main() {
    let sold = vec!["Old Mill", "Ash Bay", "Old Mill", "Reed Point", "Old Mill"];
    let mut counts = HashMap::new();
    for port in &sold {
        *counts.entry(*port).or_insert(0) += 1;
    }
    let mut ports = Vec::new();
    for port in counts.keys() {
        ports.push(*port);
    }
    ports.sort();
    for port in ports {
        println!("{}: {}", port, counts[port]);
    }
}

use std::collections::BTreeMap;

fn main() {
    let ports = ["Ash Bay", "Old Mill", "Ash Bay", "Reed Point", "Ash Bay", "Old Mill"];
    let mut count: BTreeMap<&str, u32> = BTreeMap::new();
    for port in ports {
        *count.entry(port).or_insert(0) += 1;
    }
    for (port, n) in &count {
        println!("{}: {}", port, n);
    }
}

use std::collections::BTreeMap;

fn main() {
    let mut piers = BTreeMap::new();
    piers.insert("Stonehaven", 4);
    piers.insert("Ash Bay", 2);
    piers.insert("Old Mill", 3);
    for (port, count) in &piers {
        println!("{}: {}", port, count);
    }
}

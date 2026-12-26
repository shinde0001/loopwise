use std::collections::HashMap;

fn main() {
    let stops = ["Ash Bay", "Old Mill", "Ash Bay", "Reed Point", "Old Mill", "Ash Bay"];
    let mut counts: HashMap<&str, u32> = HashMap::new();
    for stop in stops {
        *counts.entry(stop).or_insert(0) += 1;
    }
    let mut sorted: Vec<(&str, u32)> = counts.into_iter().collect();
    sorted.sort();
    println!("{:?}", sorted);
}

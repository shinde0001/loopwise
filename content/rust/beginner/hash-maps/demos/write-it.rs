use std::collections::HashMap;

fn main() {
    let mut piers = HashMap::new();
    piers.insert("Ash Bay", 2);
    piers.insert("Stonehaven", 4);
    println!("{:?}", piers.get("Stonehaven"));
}

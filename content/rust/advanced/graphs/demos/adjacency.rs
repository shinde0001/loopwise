use std::collections::HashMap;

fn main() {
    let routes = [
        ("North Pier", "Ash Bay"),
        ("Ash Bay", "Old Mill"),
        ("Ash Bay", "Stonehaven"),
        ("Old Mill", "Reed Point"),
    ];
    let mut next_to: HashMap<&str, Vec<&str>> = HashMap::new();
    for (a, b) in routes {
        next_to.entry(a).or_default().push(b);
        next_to.entry(b).or_default().push(a);
    }
    let mut ash_bay = next_to["Ash Bay"].clone();
    ash_bay.sort();
    println!("{:?}", ash_bay);
    println!("{}", next_to["Reed Point"].len());
}

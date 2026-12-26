use std::collections::HashSet;

fn main() {
    let ports: HashSet<&str> = HashSet::from(["Ash Bay", "Old Mill", "Reed Point", "Stonehaven", "North Pier"]);
    let mut sorted: Vec<&&str> = ports.iter().collect();
    sorted.sort();
    println!("{:?}", sorted);
}

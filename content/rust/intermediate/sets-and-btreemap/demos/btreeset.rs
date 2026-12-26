use std::collections::BTreeSet;

fn main() {
    let mut visited = BTreeSet::new();
    for port in vec!["Reed Point", "Ash Bay", "Old Mill", "Ash Bay"] {
        visited.insert(port);
    }
    println!("{:?}", visited);
    println!("{:?} {:?}", visited.first(), visited.last());
}

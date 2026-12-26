use std::collections::HashSet;

fn main() {
    let heron: HashSet<&str> = HashSet::from(["Ash Bay", "Old Mill", "Stonehaven"]);
    let swan: HashSet<&str> = HashSet::from(["Old Mill", "Reed Point", "Stonehaven"]);
    let mut both: Vec<&&str> = heron.intersection(&swan).collect();
    let mut only_heron: Vec<&&str> = heron.difference(&swan).collect();
    let mut any: Vec<&&str> = heron.union(&swan).collect();
    both.sort();
    only_heron.sort();
    any.sort();
    println!("both: {:?}", both);
    println!("only Heron: {:?}", only_heron);
    println!("any: {:?}", any);
}

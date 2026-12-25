use std::collections::HashMap;

fn main() {
    let mut fares = HashMap::new();
    fares.insert("Ash Bay", 450);
    println!("{}", fares["Stonehaven"]);
}

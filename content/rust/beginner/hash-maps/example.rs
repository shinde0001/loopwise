use std::collections::HashMap;

fn main() {
    let mut fares = HashMap::new();
    fares.insert("Ash Bay", 450);
    fares.insert("Old Mill", 600);
    fares.insert("Ash Bay", 500);
    println!("Ports: {}", fares.len());
    match fares.get("Ash Bay") {
        Some(f) => println!("Ash Bay: {}", f),
        None => println!("unknown"),
    }
    println!("Reed Point known: {}", fares.contains_key("Reed Point"));
}

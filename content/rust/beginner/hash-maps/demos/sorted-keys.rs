use std::collections::HashMap;

fn main() {
    let mut fares = HashMap::new();
    fares.insert(String::from("Reed Point"), 700);
    fares.insert(String::from("Ash Bay"), 450);
    fares.insert(String::from("Old Mill"), 600);
    let mut names: Vec<&String> = fares.keys().collect();
    names.sort();
    for name in names {
        println!("{}: {}", name, fares[name]);
    }
}

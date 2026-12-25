use std::collections::HashMap;

fn main() {
    let mut seats = HashMap::new();
    seats.insert("Swan", 120);
    seats.insert("Heron", 200);
    for name in vec!["Heron", "Kestrel"] {
        match seats.get(name) {
            Some(n) => println!("{}: {} seats", name, n),
            None => println!("{}: no such ferry", name),
        }
    }
}

use std::collections::HashMap;
use std::io;

fn main() {
    let mut fares = HashMap::new();
    fares.insert("Ash Bay", 450);
    fares.insert("Old Mill", 600);
    fares.insert("Reed Point", 700);

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let port = line.trim();

    match fares.get(port) {
        Some(fare) => println!("{}: {} cents", port, fare),
        None => println!("No fare for {}", port),
    }
}

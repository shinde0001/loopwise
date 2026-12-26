use std::collections::hash_map::Entry;
use std::collections::HashMap;
use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut bookings: HashMap<String, String> = HashMap::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts.len() != 2 {
            println!("Bad line: {}", line);
            continue;
        }
        match bookings.entry(String::from(parts[0])) {
            Entry::Vacant(place) => {
                println!("New booking {} for {}", parts[0], parts[1]);
                place.insert(String::from(parts[1]));
            }
            Entry::Occupied(mut place) => {
                if place.get() == parts[1] {
                    println!("{} unchanged", parts[0]);
                } else {
                    let old = place.insert(String::from(parts[1]));
                    println!("{} changed: {} -> {}", parts[0], old, parts[1]);
                }
            }
        }
    }
    println!("{} bookings", bookings.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

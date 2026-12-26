use std::collections::hash_map::Entry;
use std::collections::HashMap;

fn main() {
    let mut seats: HashMap<&str, &str> = HashMap::new();
    for (seat, name) in vec![("12A", "Lena"), ("14C", "Omar"), ("12A", "Yuki")] {
        match seats.entry(seat) {
            Entry::Vacant(place) => {
                place.insert(name);
                println!("{} booked for {}", seat, name);
            }
            Entry::Occupied(place) => {
                println!("{} is taken by {}", seat, place.get());
            }
        }
    }
}

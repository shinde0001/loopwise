struct Ferry {
    name: String,
    seats: u32,
    decks: u32,
}

impl Ferry {
    fn new(name: &str, seats: u32, decks: u32) -> Ferry {
        Ferry { name: String::from(name), seats, decks }
    }
}

fn main() {
    let heron = Ferry::new("Heron", 3, 120);
    println!("{}: {} seats on {} decks", heron.name, heron.seats, heron.decks);
}

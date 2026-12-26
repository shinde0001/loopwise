struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
    crossings: u32,
}

impl Ferry {
    fn new(name: &str, seats: u32) -> Ferry {
        Ferry { name: String::from(name), seats: seats, on_board: 0, crossings: 0 }
    }
}

fn main() {
    let swan = Ferry::new("Swan", 120);
    let kestrel = Ferry::new("Kestrel", 60);
    println!("{}: {} seats, {} on board, {} crossings", swan.name, swan.seats, swan.on_board, swan.crossings);
    println!("{}: {} seats, {} on board, {} crossings", kestrel.name, kestrel.seats, kestrel.on_board, kestrel.crossings);
}

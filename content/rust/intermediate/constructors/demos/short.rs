struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn new(name: &str, seats: u32) -> Self {
        Self { name: String::from(name), seats, on_board: 0 }
    }
}

fn main() {
    let heron = Ferry::new("Heron", 40);
    println!("{} {} {}", heron.name, heron.seats, heron.on_board);
}

struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn new(name: &str, seats: u32) -> Self {
        Self { name: String::from(name), seats, on_board: 0 }
    }

    fn small(name: &str) -> Self {
        Self::new(name, 40)
    }

    fn free(&self) -> u32 {
        self.seats - self.on_board
    }
}

fn main() {
    let swan = Ferry::new("Swan", 120);
    let gull = Ferry::small("Gull");
    println!("{}: {} free", swan.name, swan.free());
    println!("{}: {} free", gull.name, gull.free());
}

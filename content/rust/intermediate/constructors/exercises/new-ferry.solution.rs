use std::io;

struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
    crossings: u32,
}

impl Ferry {
    fn new(name: &str, seats: u32) -> Self {
        Self { name: String::from(name), seats, on_board: 0, crossings: 0 }
    }
}

fn main() {
    let name = read_line();
    let seats: u32 = read_line().parse().unwrap();
    let ferry = Ferry::new(&name, seats);
    println!("{}: {} seats, {} on board, {} crossings", ferry.name, ferry.seats, ferry.on_board, ferry.crossings);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

use std::io;

struct Ferry {
    name: String,
    seats: u32,
}

impl Ferry {
    fn new(name: &str, seats: u32) -> Self {
        Self { name: String::from(name), seats }
    }
}

fn main() {
    let name = read_line();
    let seats: u32 = read_line().parse().unwrap();
    let ferry = Ferry::new(&name, seats);
    println!("Registered {} with {} seats", ferry.name, ferry.seats);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

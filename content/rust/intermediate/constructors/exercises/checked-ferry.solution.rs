use std::io;

struct Ferry {
    name: String,
    seats: u32,
}

impl Ferry {
    fn checked(name: &str, seats: u32) -> Option<Self> {
        if name.is_empty() || seats == 0 || seats > 400 {
            return None;
        }
        Some(Self { name: String::from(name), seats })
    }
}

fn main() {
    let name = read_line();
    let seats: u32 = read_line().parse().unwrap();
    match Ferry::checked(&name, seats) {
        Some(ferry) => println!("Registered {} with {} seats", ferry.name, ferry.seats),
        None => println!("Refused: '{}' with {} seats", name, seats),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

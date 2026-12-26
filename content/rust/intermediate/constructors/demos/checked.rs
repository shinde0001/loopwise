struct Ferry {
    name: String,
    seats: u32,
}

impl Ferry {
    fn checked(name: &str, seats: u32) -> Option<Self> {
        if seats == 0 || seats > 400 {
            return None;
        }
        Some(Self { name: String::from(name), seats })
    }
}

fn main() {
    for seats in vec![60, 0, 900] {
        match Ferry::checked("Kestrel", seats) {
            Some(f) => println!("Registered {} with {} seats", f.name, f.seats),
            None => println!("Refused: {} seats", seats),
        }
    }
}

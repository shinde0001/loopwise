use std::io;

struct Ferry {
    name: String,
    seats: u32,
}

fn seats_of(fleet: &Vec<Ferry>, name: &str) -> Option<u32> {
    for ferry in fleet {
        if ferry.name == name {
            return Some(ferry.seats);
        }
    }
    None
}

fn main() {
    let fleet = vec![
        Ferry { name: String::from("Swan"), seats: 120 },
        Ferry { name: String::from("Heron"), seats: 200 },
        Ferry { name: String::from("Osprey"), seats: 90 },
    ];

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wanted = line.trim();

    match seats_of(&fleet, wanted) {
        Some(seats) => println!("{}: {} seats", wanted, seats),
        None => println!("No ferry called {}", wanted),
    }
}

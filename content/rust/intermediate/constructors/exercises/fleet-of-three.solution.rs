use std::io;

struct Ferry {
    name: String,
    seats: u32,
}

impl Ferry {
    fn new(name: &str, seats: u32) -> Self {
        Self { name: String::from(name), seats }
    }

    fn small(name: &str) -> Self {
        Self::new(name, 40)
    }

    fn large(name: &str) -> Self {
        Self::new(name, 200)
    }
}

fn main() {
    let mut fleet: Vec<Ferry> = Vec::new();
    loop {
        let line = read_line();
        let parts: Vec<&str> = line.split(' ').collect();
        if parts[0] == "end" {
            break;
        }
        let ferry = if parts[0] == "small" {
            Ferry::small(parts[1])
        } else if parts[0] == "large" {
            Ferry::large(parts[1])
        } else {
            Ferry::new(parts[1], parts[2].parse().unwrap())
        };
        println!("{}: {} seats", ferry.name, ferry.seats);
        fleet.push(ferry);
    }
    let mut seats = 0;
    for f in &fleet {
        seats += f.seats;
    }
    println!("Fleet: {} ferries, {} seats", fleet.len(), seats);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

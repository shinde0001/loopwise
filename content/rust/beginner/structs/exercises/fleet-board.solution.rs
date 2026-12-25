struct Ferry {
    name: String,
    seats: u32,
}

fn main() {
    let fleet = vec![
        Ferry { name: String::from("Swan"), seats: 120 },
        Ferry { name: String::from("Heron"), seats: 200 },
        Ferry { name: String::from("Osprey"), seats: 90 },
        Ferry { name: String::from("Wren"), seats: 150 },
    ];
    let mut biggest = &fleet[0];
    for ferry in &fleet {
        println!("{}: {} seats", ferry.name, ferry.seats);
        if ferry.seats > biggest.seats {
            biggest = ferry;
        }
    }
    println!("Biggest: {}", biggest.name);
}

struct Ferry {
    name: String,
    seats: u32,
}

fn main() {
    let fleet = vec![
        Ferry { name: String::from("Swan"), seats: 120 },
        Ferry { name: String::from("Heron"), seats: 200 },
        Ferry { name: String::from("Osprey"), seats: 90 },
    ];
    let mut total = 0;
    for ferry in &fleet {
        println!("{}: {}", ferry.name, ferry.seats);
        total += ferry.seats;
    }
    println!("Seats in the fleet: {}", total);
}

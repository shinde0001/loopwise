use std::io;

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

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wanted = line.trim();

    println!("Looking for {} among {} ferries", wanted, fleet.len());
    println!("{} {}", fleet[0].name, fleet[0].seats);
}

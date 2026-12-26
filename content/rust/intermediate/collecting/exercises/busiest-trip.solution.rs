use std::io;

struct Trip {
    ferry: String,
    port: String,
    passengers: u32,
}

fn main() {
    let mut trips = Vec::new();
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        let parts: Vec<&str> = line.split(',').collect();
        trips.push(Trip { ferry: String::from(parts[0]), port: String::from(parts[1]), passengers: parts[2].parse().unwrap() });
    }
    match trips.iter().max_by_key(|t| t.passengers) {
        Some(t) => println!("Busiest: {} to {}, {}", t.ferry, t.port, t.passengers),
        None => println!("No trips"),
    }
    let quiet = trips.iter().filter(|t| t.passengers < 50).count();
    println!("Quiet trips: {}", quiet);
    let full = trips.iter().any(|t| t.passengers >= 300);
    println!("Any full: {}", if full { "yes" } else { "no" });
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

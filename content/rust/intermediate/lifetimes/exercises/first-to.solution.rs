use std::io;

struct Trip {
    ferry: String,
    port: String,
}

fn first_to<'a>(trips: &'a [Trip], port: &str) -> Option<&'a Trip> {
    trips.iter().find(|t| t.port == port)
}

fn main() {
    let mut trips = Vec::new();
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        let (ferry, port) = line.split_once(',').unwrap();
        trips.push(Trip { ferry: ferry.to_string(), port: port.to_string() });
    }
    let wanted = read_line();
    match first_to(&trips, &wanted) {
        Some(t) => println!("{} goes to {}", t.ferry, t.port),
        None => println!("No ferry to {}", wanted),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

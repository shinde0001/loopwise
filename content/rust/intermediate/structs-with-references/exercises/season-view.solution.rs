use std::io;

struct Trip {
    ferry: String,
    port: String,
    passengers: u32,
}

struct Season<'a> {
    trips: &'a [Trip],
}

impl<'a> Season<'a> {
    fn busiest(&self) -> Option<&'a Trip> {
        self.trips.iter().max_by_key(|t| t.passengers)
    }

    fn to_port(&self, port: &str) -> Vec<&'a Trip> {
        self.trips.iter().filter(|t| t.port == port).collect()
    }
}

fn main() {
    let mut trips = Vec::new();
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        let parts: Vec<&str> = line.split(',').collect();
        trips.push(Trip { ferry: parts[0].to_string(), port: parts[1].to_string(), passengers: parts[2].parse().unwrap() });
    }
    let port = read_line();
    let season = Season { trips: &trips };
    match season.busiest() {
        Some(t) => println!("Busiest: {} to {}, {}", t.ferry, t.port, t.passengers),
        None => println!("Busiest: none"),
    }
    let found = season.to_port(&port);
    let names: Vec<&str> = found.iter().map(|t| t.ferry.as_str()).collect();
    if names.is_empty() {
        println!("{}: no trips", port);
    } else {
        println!("{}: {}", port, names.join(", "));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

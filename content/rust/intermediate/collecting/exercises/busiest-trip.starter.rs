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
    for t in &trips {
        println!("{} {} {}", t.ferry, t.port, t.passengers);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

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
        trips.push(Trip { ferry: parts[0].to_string(), port: parts[1].to_string(), passengers: parts[2].parse().unwrap() });
    }
    let port = read_line();
    for t in &trips {
        println!("{} {} {}", t.ferry, t.port, t.passengers);
    }
    println!("Port: {}", port);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

use std::io;

struct Trip {
    ferry: String,
    port: String,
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
    println!("{} trips, looking for {}", trips.len(), wanted);
    for t in &trips {
        println!("{} {}", t.ferry, t.port);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

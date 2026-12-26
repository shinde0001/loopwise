use std::io;

struct Shuttle {
    ports: Vec<String>,
    at: usize,
    forward: bool,
}

fn main() {
    let line = read_line();
    let stops: usize = read_line().parse().unwrap();
    let shuttle = Shuttle { ports: line.split(',').map(|p| p.to_string()).collect(), at: 0, forward: true };
    println!("{} ports, {} stops, at {}, forward {}", shuttle.ports.len(), stops, shuttle.at, shuttle.forward);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

use std::collections::HashMap;
use std::io;

fn main() {
    let count = read_number();
    let mut counts: HashMap<String, u32> = HashMap::new();
    for _ in 0..count {
        let port = read_line();
        *counts.entry(port).or_insert(0) += 1;
    }
    let mut ports: Vec<&String> = counts.keys().collect();
    ports.sort();
    for port in ports {
        println!("{}: {}", port, counts[port]);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

fn read_number() -> u32 {
    read_line().parse().unwrap()
}

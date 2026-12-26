use std::collections::HashMap;
use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut groups: HashMap<String, Vec<String>> = HashMap::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        groups.entry(String::from(parts[0])).or_default().push(String::from(parts[1]));
    }
    let mut ports: Vec<&String> = groups.keys().collect();
    ports.sort();
    for port in ports {
        println!("{}: {}", port, groups[port].join(", "));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

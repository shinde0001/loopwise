use std::collections::HashMap;
use std::io;

fn main() {
    let count = read_number();
    let mut money: HashMap<String, u32> = HashMap::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        let fare: u32 = parts[1].parse().unwrap();
        *money.entry(String::from(parts[0])).or_insert(0) += fare;
    }
    let mut ports: Vec<&String> = money.keys().collect();
    ports.sort();
    let mut best = ports[0];
    for port in &ports {
        println!("{}: {}", port, money[*port]);
        if money[*port] > money[best] {
            best = port;
        }
    }
    println!("Best: {}", best);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

fn read_number() -> u32 {
    read_line().parse().unwrap()
}

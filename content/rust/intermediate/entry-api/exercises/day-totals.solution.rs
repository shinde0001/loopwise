use std::collections::HashMap;
use std::io;

#[derive(Default)]
struct Totals {
    tickets: u32,
    cents: u32,
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut totals: HashMap<String, Totals> = HashMap::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts.len() != 2 {
            continue;
        }
        let fare: u32 = match parts[1].parse() {
            Ok(n) => n,
            Err(_) => continue,
        };
        let t = totals.entry(String::from(parts[0])).or_default();
        t.tickets += 1;
        t.cents += fare;
    }
    let mut ports: Vec<&String> = totals.keys().collect();
    ports.sort();
    for port in ports {
        let t = &totals[port];
        println!("{}: {} tickets, {} cents, {} on average", port, t.tickets, t.cents, t.cents / t.tickets);
    }
    if totals.is_empty() {
        println!("No sales");
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

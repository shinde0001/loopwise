use std::collections::BTreeMap;
use std::io::{self, BufRead};

fn main() {
    let mut per_port: BTreeMap<String, (u32, u32)> = BTreeMap::new();
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.split(',').collect();
        let tickets: u32 = parts[2].trim().parse().unwrap();
        let entry = per_port.entry(parts[1].to_string()).or_insert((0, 0));
        entry.0 += 1;
        entry.1 += tickets;
    }
    for (port, (bookings, tickets)) in &per_port {
        println!("{}: {} bookings, {} tickets", port, bookings, tickets);
    }
}

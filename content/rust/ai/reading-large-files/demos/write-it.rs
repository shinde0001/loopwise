use std::collections::BTreeMap;
use std::io::{BufRead, Cursor};

fn main() {
    let text = "1,Ash Bay,3\n1,Old Mill,2\n2,Ash Bay,1\n2,Reed Point,5\n3,Ash Bay,2\n3,Old Mill,4\n";
    let mut per_port: BTreeMap<String, u32> = BTreeMap::new();
    for line in Cursor::new(text).lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.split(',').collect();
        let tickets: u32 = parts[2].parse().unwrap();
        *per_port.entry(parts[1].to_string()).or_insert(0) += tickets;
    }
    for (port, tickets) in &per_port {
        println!("{}: {}", port, tickets);
    }
}

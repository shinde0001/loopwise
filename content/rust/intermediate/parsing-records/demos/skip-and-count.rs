// file: main.rs
use std::collections::BTreeMap;
use std::fs;

fn parse_booking(line: &str) -> Result<(String, u32), String> {
    let parts: Vec<&str> = line.split(',').map(|p| p.trim()).collect();
    if parts.len() != 3 {
        return Err(format!("expected 3 parts, found {}", parts.len()));
    }
    let seats: u32 = parts[2].parse().map_err(|_| format!("seats must be a number, got {:?}", parts[2]))?;
    Ok((String::from(parts[1]), seats))
}

fn main() {
    let text = fs::read_to_string("oldmill.txt").expect("oldmill.txt should be there");
    let mut seats_by_port: BTreeMap<String, u32> = BTreeMap::new();
    let mut bad = Vec::new();
    for (i, line) in text.lines().enumerate() {
        match parse_booking(line) {
            Ok((port, seats)) => *seats_by_port.entry(port).or_insert(0) += seats,
            Err(e) => bad.push(format!("line {}: {}", i + 1, e)),
        }
    }
    for (port, seats) in &seats_by_port {
        println!("{}: {} seats", port, seats);
    }
    for problem in &bad {
        println!("Skipped {}", problem);
    }
}
# file: oldmill.txt
Swan,Old Mill,3
Heron,Old Mill,two
Wren,Ash Bay,4
Swan,Ash Bay
Heron,Old Mill,2

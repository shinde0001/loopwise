// file: main.rs
use std::collections::BTreeMap;
use std::fs;
use std::io;

fn parse_booking(line: &str) -> Result<(String, u32), String> {
    let parts: Vec<&str> = line.split(',').map(|p| p.trim()).collect();
    if parts.len() != 3 {
        return Err(format!("expected 3 parts, found {}", parts.len()));
    }
    if parts.iter().any(|p| p.is_empty()) {
        return Err(String::from("a part is empty"));
    }
    let seats: u32 = parts[2].parse().map_err(|_| format!("seats must be a number, got {}", parts[2]))?;
    Ok((String::from(parts[1]), seats))
}

fn main() {
    let name = read_line();
    let text = match fs::read_to_string(&name) {
        Ok(text) => text,
        Err(_) => {
            println!("No file {}", name);
            return;
        }
    };
    let mut totals: BTreeMap<String, u32> = BTreeMap::new();
    let mut bad = Vec::new();
    for (i, line) in text.lines().enumerate() {
        if line.trim().is_empty() {
            continue;
        }
        match parse_booking(line) {
            Ok((port, seats)) => *totals.entry(port).or_insert(0) += seats,
            Err(e) => bad.push(format!("Line {}: {}", i + 1, e)),
        }
    }
    for (port, seats) in &totals {
        println!("{}: {} seats", port, seats);
    }
    for problem in &bad {
        println!("{}", problem);
    }
    println!("{} bad lines", bad.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
# file: thursday.txt
Swan,Old Mill,3
Heron,Old Mill,two
Wren,Ash Bay,4

Swan,Ash Bay
Heron, Reed Point ,2
Wren,Old Mill,5
# file: friday.txt
Swan,Ash Bay,2
Heron,Ash Bay,1
# file: broken.txt
Swan;Ash Bay;2
Heron,,1

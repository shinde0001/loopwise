// file: main.rs
use std::fs;
use std::io;

fn booking_lines(name: &str) -> io::Result<Vec<String>> {
    let text = fs::read_to_string(name)?;
    let mut lines = Vec::new();
    for line in text.lines() {
        if !line.trim().is_empty() {
            lines.push(String::from(line.trim()));
        }
    }
    Ok(lines)
}

fn main() {
    for name in ["monday.txt", "friday.txt"] {
        match booking_lines(name) {
            Ok(lines) => println!("{}: {} bookings", name, lines.len()),
            Err(e) => println!("{}: {}", name, e),
        }
    }
}
# file: monday.txt
Swan,Ash Bay,3

Heron,Old Mill,2

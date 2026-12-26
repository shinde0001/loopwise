// file: main.rs
use std::fs;
use std::io;
use std::io::ErrorKind;

fn load(name: &str) -> io::Result<Vec<String>> {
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
    let count: u32 = read_line().parse().unwrap();
    for _ in 0..count {
        let name = read_line();
        match load(&name) {
            Ok(lines) => println!("{}: {} bookings", name, lines.len()),
            Err(e) if e.kind() == ErrorKind::NotFound => println!("{}: not found", name),
            Err(e) => println!("{}: {}", name, e),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
# file: monday.txt
Swan,Ash Bay,3

Heron,Old Mill,2
   
Swan,Reed Point,1
# file: tuesday.txt
Wren,Stonehaven,4

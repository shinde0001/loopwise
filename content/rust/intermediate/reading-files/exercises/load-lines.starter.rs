// file: main.rs
use std::fs;
use std::io;

fn load(name: &str) -> Vec<String> {
    let text = fs::read_to_string(name).unwrap();
    let mut lines = Vec::new();
    for line in text.lines() {
        lines.push(String::from(line));
    }
    lines
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    for _ in 0..count {
        let name = read_line();
        println!("{}: {} bookings", name, load(&name).len());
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

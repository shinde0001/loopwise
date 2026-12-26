// file: main.rs
use std::fs;

fn main() {
    let text = fs::read_to_string("oldmill.txt").unwrap();
    let mut seats = 0;
    for line in text.lines() {
        let parts: Vec<&str> = line.split(',').collect();
        let here: u32 = parts[2].parse().unwrap();
        seats += here;
    }
    println!("{} seats", seats);
}
# file: oldmill.txt
Swan,Old Mill,3
Heron,Old Mill,two
Wren,Old Mill,4

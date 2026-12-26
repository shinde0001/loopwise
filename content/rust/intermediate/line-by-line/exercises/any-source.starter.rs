// file: main.rs
use std::fs;
use std::io;

fn main() {
    let text = fs::read_to_string("yesterday.txt").expect("yesterday.txt should be there");
    let mut yesterday = 0;
    for line in text.lines() {
        let parts: Vec<&str> = line.split(',').collect();
        let seats: Result<u32, _> = parts[2].trim().parse();
        if let Ok(n) = seats {
            yesterday += n;
        }
    }
    println!("Yesterday: {} seats", yesterday);
    let mut today = 0;
    for line in io::stdin().lines() {
        let line = line.expect("the input should be text");
        let parts: Vec<&str> = line.split(',').collect();
        let seats: Result<u32, _> = parts[2].trim().parse();
        if let Ok(n) = seats {
            today += n;
        }
    }
    println!("Today: {} seats", today);
}
# file: yesterday.txt
Swan,Ash Bay,3
Heron,Old Mill,two
Wren,Old Mill,4

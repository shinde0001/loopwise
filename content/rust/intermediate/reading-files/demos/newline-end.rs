// file: main.rs
use std::fs;

fn main() {
    let text = fs::read_to_string("ports.txt").unwrap();
    println!("{:?}", text);
    println!("{} lines", text.lines().count());
    for line in text.lines() {
        println!("[{}]", line);
    }
}
# file: ports.txt
Ash Bay
Old Mill

Reed Point

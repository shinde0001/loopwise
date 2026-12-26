// file: main.rs
use std::fs;

fn main() {
    println!("Before: {:?}", fs::read_to_string("log.txt").unwrap());
    fs::write("log.txt", "Wednesday\n").unwrap();
    println!("After: {:?}", fs::read_to_string("log.txt").unwrap());
}
# file: log.txt
Monday
Tuesday

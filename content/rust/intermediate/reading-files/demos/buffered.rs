// file: main.rs
use std::fs::File;
use std::io::{BufRead, BufReader};

fn main() {
    let file = File::open("bookings.txt").expect("bookings.txt should be there");
    let reader = BufReader::new(file);
    let mut seats = 0;
    for line in reader.lines() {
        let line = line.expect("a line should be readable text");
        let parts: Vec<&str> = line.split(',').collect();
        let here: u32 = parts[2].parse().unwrap();
        seats += here;
    }
    println!("{} seats booked", seats);
}
# file: bookings.txt
Swan,Ash Bay,3
Heron,Old Mill,2
Swan,Reed Point,1

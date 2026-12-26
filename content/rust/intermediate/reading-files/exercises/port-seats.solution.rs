// file: main.rs
use std::fs;
use std::io;

fn main() {
    let port = read_line();
    let text = fs::read_to_string("bookings.txt").expect("bookings.txt should be there");
    let mut seats = 0;
    let mut bookings = 0;
    for line in text.lines() {
        if line.trim().is_empty() {
            continue;
        }
        let parts: Vec<&str> = line.split(',').collect();
        if parts[1] == port {
            let here: u32 = parts[2].parse().unwrap();
            seats += here;
            bookings += 1;
        }
    }
    println!("{}: {} seats in {} bookings", port, seats, bookings);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
# file: bookings.txt
Swan,Ash Bay,3
Heron,Old Mill,2
Wren,Ash Bay,4
Swan,Reed Point,1
Heron,Ash Bay,2
Wren,Old Mill,6


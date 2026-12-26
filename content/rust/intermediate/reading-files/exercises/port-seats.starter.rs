// file: main.rs
use std::fs;
use std::io;

fn main() {
    let port = read_line();
    let text = fs::read_to_string("bookings.txt").unwrap();
    println!("{}", text.len());
    println!("{}: 0 seats in 0 bookings", port);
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


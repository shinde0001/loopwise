// file: main.rs
use std::fs;

fn main() {
    let text = fs::read_to_string("bookings.txt").unwrap();
    print!("{}", text);
}
# file: bookings.txt
Swan,Ash Bay,3
Heron,Old Mill,2

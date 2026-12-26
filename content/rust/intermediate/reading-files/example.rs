// file: main.rs
use std::fs;

fn main() {
    match fs::read_to_string("bookings.txt") {
        Ok(text) => {
            println!("{} bookings", text.lines().count());
            for line in text.lines() {
                println!("- {}", line);
            }
        }
        Err(e) => println!("Cannot read bookings.txt: {}", e),
    }
}
# file: bookings.txt
Swan,Ash Bay,3
Heron,Old Mill,2
Swan,Reed Point,1

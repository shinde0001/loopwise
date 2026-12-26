use std::fs;

fn main() {
    match fs::read_to_string("bookings.txt") {
        Ok(text) => print!("{}", text),
        Err(e) => println!("Cannot read bookings.txt: {}", e),
    }
    println!("The office stays open");
}

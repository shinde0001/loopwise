// file: main.rs
use std::fs;

fn main() {
    match fs::read_to_string("crew.txt") {
        Ok(text) => {
            for line in text.lines() {
                println!("On duty: {}", line);
            }
        }
        Err(e) => println!("No crew list: {}", e),
    }
}
# file: crew.txt
Halla
Pim

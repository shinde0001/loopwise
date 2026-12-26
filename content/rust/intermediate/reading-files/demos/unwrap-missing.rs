use std::fs;

fn main() {
    let text = fs::read_to_string("bookings.txt").unwrap();
    print!("{}", text);
    println!("The office stays open");
}

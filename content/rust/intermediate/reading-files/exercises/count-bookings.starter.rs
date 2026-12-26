// file: main.rs
use std::io;

fn main() {
    let name = read_line();
    println!("{}: ? bookings", name);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
# file: monday.txt
Swan,Ash Bay,3
Heron,Old Mill,2
Swan,Reed Point,1
# file: tuesday.txt
Swan,Ash Bay,2
Wren,Stonehaven,4
Heron,Ash Bay,1
Swan,Old Mill,2
Wren,North Pier,3
# file: sunday.txt

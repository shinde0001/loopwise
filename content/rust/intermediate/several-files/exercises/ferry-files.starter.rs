// file: main.rs
use std::io;

pub struct Ferry {
    pub name: String,
    seats: u32,
}

impl Ferry {
    pub fn new(name: &str, seats: u32) -> Ferry {
        Ferry { name: String::from(name), seats }
    }

    pub fn seats(&self) -> u32 {
        self.seats
    }
}

pub fn car_fare(ferry: &Ferry) -> u32 {
    if ferry.seats() >= 100 { 900 } else { 700 }
}

fn main() {
    let name = read_line();
    let seats: u32 = read_line().parse().unwrap();
    let ferry = Ferry::new(&name, seats);
    println!("{}: car fare {} cents", ferry.name, car_fare(&ferry));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
// file: boats.rs
// file: fares.rs

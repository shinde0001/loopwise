// file: main.rs
use std::io;

mod boats;
mod fares;

use boats::Ferry;

fn main() {
    let name = read_line();
    let seats: u32 = read_line().parse().unwrap();
    let ferry = Ferry::new(&name, seats);
    println!("{}: car fare {} cents", ferry.name, fares::car_fare(&ferry));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
// file: boats.rs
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
// file: fares.rs
use crate::boats::Ferry;

pub fn car_fare(ferry: &Ferry) -> u32 {
    if ferry.seats() >= 100 { 900 } else { 700 }
}

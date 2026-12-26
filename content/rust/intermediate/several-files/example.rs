// file: main.rs
mod boats;
mod fares;

use boats::Ferry;

fn main() {
    let swan = Ferry::new("Swan", 120);
    println!("{}: car fare {} cents", swan.name, fares::car(&swan));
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

pub fn car(ferry: &Ferry) -> u32 {
    if ferry.seats() >= 100 { 900 } else { 700 }
}

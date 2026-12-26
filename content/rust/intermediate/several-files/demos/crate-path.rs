// file: main.rs
mod boats;
mod fares;

fn main() {
    println!("{}", fares::car_fare());
}
// file: boats.rs
pub fn big_ferry() -> bool {
    true
}
// file: fares.rs
use crate::boats;

pub fn car_fare() -> u32 {
    if boats::big_ferry() { 900 } else { 700 }
}

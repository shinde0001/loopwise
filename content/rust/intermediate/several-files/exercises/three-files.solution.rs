// file: main.rs
use std::io;

mod boats;
mod fares;
mod tickets;

use boats::Ferry;

fn main() {
    let ferry = Ferry::new("Heron", 80);
    println!("Ferry: {}", ferry.name);
    let count: u32 = read_line().parse().unwrap();
    let mut total = 0;
    for _ in 0..count {
        let kind = read_line();
        match tickets::price(&kind, &ferry) {
            Some(cents) => {
                println!("{}: {} cents", kind, cents);
                total += cents;
            }
            None => println!("Unknown ticket: {}", kind),
        }
    }
    println!("Total: {} cents", total);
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

pub fn adult() -> u32 {
    450
}

pub fn child() -> u32 {
    250
}

pub fn car(ferry: &Ferry) -> u32 {
    if ferry.seats() >= 100 { 900 } else { 700 }
}
// file: tickets.rs
use crate::boats::Ferry;
use crate::fares;

pub fn price(kind: &str, ferry: &Ferry) -> Option<u32> {
    match kind {
        "adult" => Some(fares::adult()),
        "child" => Some(fares::child()),
        "car" => Some(fares::car(ferry)),
        "car+adult" => Some(fares::car(ferry) + fares::adult()),
        _ => None,
    }
}

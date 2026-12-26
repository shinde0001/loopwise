use std::ops::{Add, Mul};

#[derive(Debug, Clone, Copy, PartialEq, PartialOrd)]
struct Cents(u32);

impl Add for Cents {
    type Output = Cents;

    fn add(self, other: Cents) -> Cents {
        Cents(self.0 + other.0)
    }
}

impl Mul<u32> for Cents {
    type Output = Cents;

    fn mul(self, times: u32) -> Cents {
        Cents(self.0 * times)
    }
}

fn main() {
    let ticket = Cents(450);
    let bike = Cents(150);
    let total = (ticket + bike) * 2;
    println!("{:?}", total);
    println!("{}", ticket > bike);
    println!("{}", ticket == Cents(450));
}

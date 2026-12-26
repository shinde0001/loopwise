use std::ops::{Add, Sub};

#[derive(Debug, Clone, Copy, PartialEq)]
struct Minutes(u32);

impl Add for Minutes {
    type Output = Minutes;

    fn add(self, other: Minutes) -> Minutes {
        Minutes(self.0 + other.0)
    }
}

impl Sub for Minutes {
    type Output = Minutes;

    fn sub(self, other: Minutes) -> Minutes {
        Minutes(self.0 - other.0)
    }
}

fn main() {
    let leg = Minutes(25);
    let late = Minutes(10);
    println!("{:?}", leg + late);
    println!("{:?}", leg - late);
    println!("{}", leg - late == Minutes(15));
}

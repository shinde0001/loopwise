use std::ops::{Add, AddAssign};

#[derive(Debug, Clone, Copy)]
struct Cents(u32);

impl Add for Cents {
    type Output = Cents;

    fn add(self, other: Cents) -> Cents {
        Cents(self.0 + other.0)
    }
}

impl AddAssign for Cents {
    fn add_assign(&mut self, other: Cents) {
        self.0 += other.0;
    }
}

fn main() {
    let mut total = Cents(0);
    for fare in [450, 450, 150] {
        total += Cents(fare);
    }
    println!("{:?}", total);
    let more = total + Cents(50);
    println!("{:?} {:?}", total, more);
}

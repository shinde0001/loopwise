use std::ops::Add;

struct Cents(u32);

impl Add for Cents {
    type Output = Cents;

    fn add(self, other: Cents) -> Cents {
        Cents(self.0 + other.0)
    }
}

fn main() {
    let ticket = Cents(450);
    let bike = Cents(150);
    let total = ticket + bike;
    println!("{} {}", total.0, ticket.0);
}

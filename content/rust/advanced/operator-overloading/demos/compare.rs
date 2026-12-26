use std::cmp::Ordering;

#[derive(Debug, Clone, Copy)]
struct Fare {
    cents: u32,
    note: char,
}

impl PartialEq for Fare {
    fn eq(&self, other: &Fare) -> bool {
        self.cents == other.cents
    }
}

impl PartialOrd for Fare {
    fn partial_cmp(&self, other: &Fare) -> Option<Ordering> {
        self.cents.partial_cmp(&other.cents)
    }
}

fn main() {
    let a = Fare { cents: 450, note: 'a' };
    let b = Fare { cents: 450, note: 'b' };
    let c = Fare { cents: 600, note: 'c' };
    println!("{} {} {}", a == b, a < c, c <= b);
    println!("{} {} {}", a.note, b.note, c.note);
}

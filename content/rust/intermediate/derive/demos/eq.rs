#[derive(PartialEq)]
enum Kind {
    Adult,
    Car,
}

#[derive(PartialEq)]
struct Fare {
    kind: Kind,
    cents: u32,
}

fn main() {
    let a = Fare { kind: Kind::Adult, cents: 450 };
    let b = Fare { kind: Kind::Adult, cents: 450 };
    let c = Fare { kind: Kind::Car, cents: 450 };
    println!("{} {}", a == b, a == c);
    println!("{}", c.kind == Kind::Car);
    println!("{}", a.cents != 450);
}

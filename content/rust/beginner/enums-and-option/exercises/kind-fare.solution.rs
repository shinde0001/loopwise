enum Kind {
    Adult,
    Child,
    Car,
}

fn fare(kind: &Kind) -> u32 {
    match kind {
        Kind::Adult => 450,
        Kind::Child => 250,
        Kind::Car => 900,
    }
}

fn main() {
    println!("Adult: {}", fare(&Kind::Adult));
    println!("Child: {}", fare(&Kind::Child));
    println!("Car: {}", fare(&Kind::Car));
}

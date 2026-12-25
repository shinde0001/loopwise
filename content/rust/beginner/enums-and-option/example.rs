enum Kind {
    Adult,
    Child,
}

fn fare(kind: &Kind) -> u32 {
    match kind {
        Kind::Adult => 450,
        Kind::Child => 250,
    }
}

fn main() {
    let tickets = vec![Kind::Adult, Kind::Child];
    println!("First fare: {}", fare(&tickets[0]));
    match tickets.get(2) {
        Some(kind) => println!("Third fare: {}", fare(kind)),
        None => println!("There is no third ticket"),
    }
}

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
    let day = vec![Kind::Car, Kind::Adult, Kind::Child, Kind::Child];
    let mut total = 0;
    for t in &day {
        total += fare(t);
    }
    println!("Total: {}", total);
}

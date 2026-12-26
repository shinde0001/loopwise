#[derive(Debug)]
enum Kind {
    Adult,
    Child,
}

#[derive(Debug)]
struct Ticket {
    number: u32,
    kind: Kind,
    port: String,
}

fn main() {
    let t = Ticket { number: 3, kind: Kind::Child, port: String::from("Ash Bay") };
    println!("{:?}", t);
    println!("{:#?}", t);
    println!("{:?} {:?} {} {}", t.kind, Kind::Adult, t.number, t.port);
}

#[derive(PartialEq)]
struct Ticket {
    number: u32,
    port: String,
}

fn main() {
    let a = Ticket { number: 7, port: String::from("Ash Bay") };
    let b = Ticket { number: 7, port: String::from("Ash Bay") };
    let c = Ticket { number: 7, port: String::from("Old Mill") };
    println!("{} {} {}", a == b, a == c, a != c);
}

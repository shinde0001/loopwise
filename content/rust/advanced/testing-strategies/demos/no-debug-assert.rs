#[derive(PartialEq)]
struct Ticket {
    fare: u32,
}

fn main() {
    let a = Ticket { fare: 300 };
    let b = Ticket { fare: 300 };
    assert_eq!(a, b);
    println!("same");
}

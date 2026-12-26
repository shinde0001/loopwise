#[derive(Debug, Clone, PartialEq)]
struct Fare {
    port: String,
    cents: u32,
}

fn main() {
    let ash = Fare { port: String::from("Ash Bay"), cents: 450 };
    let mut copy = ash.clone();
    println!("{:?}", copy);
    println!("{}", ash == copy);
    copy.cents = 500;
    println!("{}", ash == copy);
    println!("{} {}", ash.port, ash.cents);
}

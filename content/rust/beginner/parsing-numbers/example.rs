use std::io;

fn main() {
    let mut adults = String::new();
    io::stdin().read_line(&mut adults).expect("could not read");
    let mut children = String::new();
    io::stdin().read_line(&mut children).expect("could not read");
    let adults: u32 = adults.trim().parse().expect("adults: not a whole number");
    let children: u32 = children.trim().parse().expect("children: not a whole number");
    let people = adults + children;
    println!("People: {}", people);
    println!("Fare: {} cents", adults * 480 + children * 240);
}

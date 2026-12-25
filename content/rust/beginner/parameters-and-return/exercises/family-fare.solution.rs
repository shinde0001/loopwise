use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let adults: u32 = line.trim().parse().unwrap();

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let children: u32 = line.trim().parse().unwrap();

    println!("Fare: {} cents", fare(adults, children));
}

fn fare(adults: u32, children: u32) -> u32 {
    adults * 450 + children * 250
}

use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let adults: u32 = line.trim().parse().unwrap();

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let children: u32 = line.trim().parse().unwrap();

    println!("Fare: {} cents", adults + children);
}

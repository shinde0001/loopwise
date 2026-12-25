use std::io;

fn main() {
    let seats = 120;

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let passengers: i32 = line.trim().parse().unwrap();

    println!("Passengers: {} of {}", passengers, seats);
    println!("Full: {}", passengers >= seats);
    println!("Empty: {}", passengers == 0);
}

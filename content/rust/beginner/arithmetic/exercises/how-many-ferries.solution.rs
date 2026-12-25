use std::io;

fn main() {
    let seats = 120;
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let passengers: u32 = line.trim().parse().expect("not a whole number");
    println!("Full ferries: {}", passengers / seats);
    println!("Left over: {}", passengers % seats);
    println!("Ferries needed: {}", (passengers + seats - 1) / seats);
}

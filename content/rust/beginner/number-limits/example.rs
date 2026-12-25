use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let passengers: u64 = line.trim().parse().expect("not a whole number");
    println!("A u8 holds {} to {}", u8::MIN, u8::MAX);
    println!("An i32 holds {} to {}", i32::MIN, i32::MAX);
    let year_fares = passengers * 480;
    println!("Fares this year: {} cents", year_fares);
    let gate: u8 = 250;
    println!("Gate counter: {}", gate.saturating_add(10));
}

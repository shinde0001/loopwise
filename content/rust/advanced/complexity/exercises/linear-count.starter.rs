use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let numbers: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    let size = numbers[0];
    let wanted = numbers[1];
    println!("Looking for {} among {} bookings", wanted, size);
}

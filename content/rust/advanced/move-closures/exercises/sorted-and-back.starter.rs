use std::io;

fn main() {
    let line = read_line();
    let mut seats: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    seats.sort();
    seats.reverse();
    println!("Sorted: {:?}", seats);
    println!("Seats: {}", seats.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

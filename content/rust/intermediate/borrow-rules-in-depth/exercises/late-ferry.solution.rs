use std::io;

fn main() {
    let mut trips = read_numbers();
    let late = read_number();
    let first = &trips[0];
    println!("First: {}", first);
    trips.push(late);
    println!("Trips: {:?}", trips);
}

fn read_numbers() -> Vec<u32> {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.split_whitespace().map(|w| w.parse().unwrap()).collect()
}

fn read_number() -> u32 {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.trim().parse().unwrap()
}

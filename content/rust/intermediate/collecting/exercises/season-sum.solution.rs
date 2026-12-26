use std::io;

fn main() {
    let line = read_line();
    let trips: Vec<u32> = line.split_whitespace().map(|w| w.parse().unwrap()).collect();
    let total: u32 = trips.iter().sum();
    println!("Trips: {}", trips.len());
    println!("Passengers: {}", total);
    match trips.iter().max() {
        Some(most) => println!("Busiest: {}", most),
        None => println!("Busiest: none"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

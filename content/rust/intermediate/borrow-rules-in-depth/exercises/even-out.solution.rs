use std::io;

fn main() {
    let mut trips = read_numbers();
    let most = *trips.iter().max().unwrap();
    let least = *trips.iter().min().unwrap();
    let i = trips.iter().position(|p| *p == most).unwrap();
    let j = trips.iter().position(|p| *p == least).unwrap();
    let moved = (most - least) / 2;
    trips[i] -= moved;
    trips[j] += moved;
    println!("Moved {}: {:?}", moved, trips);
}

fn read_numbers() -> Vec<u32> {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.split_whitespace().map(|w| w.parse().unwrap()).collect()
}

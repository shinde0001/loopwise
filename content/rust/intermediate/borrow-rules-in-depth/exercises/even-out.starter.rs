use std::io;

fn main() {
    let trips = read_numbers();
    let most = *trips.iter().max().unwrap();
    let least = *trips.iter().min().unwrap();
    println!("Most {}, least {}: {:?}", most, least, trips);
}

fn read_numbers() -> Vec<u32> {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.split_whitespace().map(|w| w.parse().unwrap()).collect()
}

use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let mut fares: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    line.clear();
    io::stdin().read_line(&mut line).unwrap();
    let rise: u32 = line.trim().parse().unwrap();
    for fare in fares.iter_mut() {
        *fare += rise;
    }
    println!("Fares: {:?}", fares);
}

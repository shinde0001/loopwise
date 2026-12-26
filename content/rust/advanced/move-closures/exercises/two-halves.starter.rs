use std::io;

fn main() {
    let line = read_line();
    let fares: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    let middle = fares.len() / 2;
    let first: u32 = fares[..middle].iter().sum();
    let second: u32 = fares[middle..].iter().sum();
    println!("First half: {}", first);
    println!("Second half: {}", second);
    println!("Fares: {}, total {}", fares.len(), first + second);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

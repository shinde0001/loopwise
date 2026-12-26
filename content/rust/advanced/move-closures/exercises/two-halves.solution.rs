use std::io;
use std::thread;

fn main() {
    let line = read_line();
    let fares: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    let middle = fares.len() / 2;
    let first_part = fares[..middle].to_vec();
    let second_part = fares[middle..].to_vec();
    let a = thread::spawn(move || first_part.iter().sum::<u32>());
    let b = thread::spawn(move || second_part.iter().sum::<u32>());
    let first = a.join().unwrap();
    let second = b.join().unwrap();
    println!("First half: {}", first);
    println!("Second half: {}", second);
    println!("Fares: {}, total {}", fares.len(), first + second);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

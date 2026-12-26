use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let fares: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    let (left, right) = fares.split_at(fares.len() / 2);
    let a: u32 = left.iter().sum();
    let b: u32 = right.iter().sum();
    println!("Left: {}", a);
    println!("Right: {}", b);
    println!("Total: {}", a + b);
}

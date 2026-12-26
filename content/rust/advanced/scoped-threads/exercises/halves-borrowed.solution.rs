use std::io;
use std::thread;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let fares: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    let (left, right) = fares.split_at(fares.len() / 2);
    let (a, b) = thread::scope(|s| {
        let first = s.spawn(|| left.iter().sum::<u32>());
        let second = s.spawn(|| right.iter().sum::<u32>());
        (first.join().unwrap(), second.join().unwrap())
    });
    println!("Left: {}", a);
    println!("Right: {}", b);
    println!("Total: {}", a + b);
}

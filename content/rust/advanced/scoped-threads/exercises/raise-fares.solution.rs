use std::io;
use std::thread;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let mut fares: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    line.clear();
    io::stdin().read_line(&mut line).unwrap();
    let rise: u32 = line.trim().parse().unwrap();
    thread::scope(|s| {
        for part in fares.chunks_mut(2) {
            s.spawn(move || {
                for fare in part.iter_mut() {
                    *fare += rise;
                }
            });
        }
    });
    println!("Fares: {:?}", fares);
}

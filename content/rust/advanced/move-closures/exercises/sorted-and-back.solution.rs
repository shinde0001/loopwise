use std::io;
use std::thread;

fn main() {
    let line = read_line();
    let seats: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    let handle = thread::spawn(move || {
        let mut seats = seats;
        seats.sort();
        seats.reverse();
        seats
    });
    let seats = handle.join().unwrap();
    println!("Sorted: {:?}", seats);
    println!("Seats: {}", seats.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

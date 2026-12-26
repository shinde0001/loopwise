use std::io;

fn main() {
    let n: u32 = read_line().parse().unwrap();
    let mut seats: Vec<u32> = Vec::new();
    // Push 0 to n-1. Print each capacity once, in order, separated by spaces.
    // Then do the same with Vec::with_capacity and count the changes.
    for i in 0..n {
        seats.push(i);
    }
    println!("{}", seats.capacity());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

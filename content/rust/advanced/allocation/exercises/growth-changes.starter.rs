use std::io;

fn main() {
    let n: u32 = read_line().parse().unwrap();
    let mut seats: Vec<u32> = Vec::new();
    // Push the numbers 0 to n-1, and count how often the capacity changes.
    for i in 0..n {
        seats.push(i);
    }
    println!("{} pushes", seats.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

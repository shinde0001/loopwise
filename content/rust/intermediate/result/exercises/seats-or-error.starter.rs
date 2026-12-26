use std::io;

fn main() {
    let text = read_line();
    let seats: u32 = text.parse().unwrap();
    println!("Seats: {}", seats);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

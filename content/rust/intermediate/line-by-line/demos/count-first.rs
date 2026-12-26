use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    for _ in 0..count {
        println!("Booking: {}", read_line());
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

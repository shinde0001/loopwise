use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let tickets: i32 = line.trim().parse().unwrap();

    println!("Tickets: {}", tickets);
}

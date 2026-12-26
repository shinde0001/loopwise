use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    println!("1: {}", line.trim());
    println!("1 lines");
}

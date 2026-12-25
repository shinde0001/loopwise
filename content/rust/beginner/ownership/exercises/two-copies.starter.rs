use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let board = String::from(line.trim());

    println!("Board: {}", board);
}

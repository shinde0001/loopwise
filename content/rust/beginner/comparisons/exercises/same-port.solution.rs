use std::io;

fn main() {
    let mut from = String::new();
    io::stdin().read_line(&mut from).unwrap();
    let mut to = String::new();
    io::stdin().read_line(&mut to).unwrap();

    println!("Same port: {}", from.trim() == to.trim());
}

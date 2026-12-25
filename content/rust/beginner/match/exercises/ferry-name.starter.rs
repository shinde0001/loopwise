use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let letter = line.trim();

    if letter == "A" {
        println!("Lake Queen");
    }
}

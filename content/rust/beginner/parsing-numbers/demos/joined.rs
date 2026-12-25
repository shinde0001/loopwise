use std::io;

fn main() {
    let mut adults = String::new();
    io::stdin().read_line(&mut adults).expect("could not read");
    let mut children = String::new();
    io::stdin().read_line(&mut children).expect("could not read");
    let people = format!("{}{}", adults.trim(), children.trim());
    println!("People: {}", people);
}

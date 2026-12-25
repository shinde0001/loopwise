use std::io;

fn main() {
    println!("Your name?");
    let mut name = String::new();
    io::stdin().read_line(&mut name).expect("could not read");
    println!("Welcome on board, {}!", name.trim());
}

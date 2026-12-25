use std::io;

fn main() {
    let first = read_name();
    let second = read_name();
    println!("{} and {}", first, second);
}

fn read_name() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

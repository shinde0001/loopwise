use std::io;

fn main() {
    let line = read_line();
    let parts: Vec<&str> = line.split(',').collect();
    println!("{} parts", parts.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

use std::io;

fn main() {
    let line = read_line();
    let words: Vec<&str> = line.split_whitespace().collect();
    println!("{} words", words.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

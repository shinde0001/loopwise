use std::io;

fn main() {
    let line = read_line();
    let trips: Vec<u32> = line.split_whitespace().map(|w| w.parse().unwrap()).collect();
    println!("{:?}", trips);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

use std::io;

fn main() {
    let tickets = numbers(&read_line());
    let size: usize = read_line().parse().unwrap();
    println!("{} hours, windows of {}", tickets.len(), size);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

fn numbers(line: &str) -> Vec<u32> {
    let mut out = Vec::new();
    for part in line.split(',') {
        if let Ok(n) = part.parse() {
            out.push(n);
        }
    }
    out
}

use std::io;

fn middle<T>(items: &Vec<T>) -> Option<&T> {
    if items.is_empty() {
        None
    } else {
        Some(&items[items.len() / 2])
    }
}

fn main() {
    let fares = numbers(&read_line());
    let ports = words(&read_line());
    println!("{:?}", middle(&fares));
    println!("{:?}", middle(&ports));
}

fn numbers(line: &str) -> Vec<u32> {
    let mut out = Vec::new();
    for part in line.split(',') {
        if !part.is_empty() {
            out.push(part.parse().unwrap());
        }
    }
    out
}

fn words(line: &str) -> Vec<String> {
    let mut out = Vec::new();
    for part in line.split(',') {
        if !part.is_empty() {
            out.push(String::from(part));
        }
    }
    out
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

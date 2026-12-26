use std::io;

fn largest<T: PartialOrd>(items: &Vec<T>) -> Option<&T> {
    if items.is_empty() {
        return None;
    }
    let mut best = &items[0];
    for item in items {
        if item > best {
            best = item;
        }
    }
    Some(best)
}

fn main() {
    let tickets = numbers(&read_line());
    let ports = words(&read_line());
    println!("{:?}", largest(&tickets));
    println!("{:?}", largest(&ports));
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

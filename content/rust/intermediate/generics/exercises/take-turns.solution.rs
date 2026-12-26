use std::io;

fn take_turns<T>(first: Vec<T>, second: Vec<T>) -> Vec<T> {
    let mut a = first;
    let mut b = second;
    a.reverse();
    b.reverse();
    let mut out = Vec::new();
    loop {
        match (a.pop(), b.pop()) {
            (None, None) => break,
            (x, y) => {
                if let Some(v) = x {
                    out.push(v);
                }
                if let Some(v) = y {
                    out.push(v);
                }
            }
        }
    }
    out
}

fn main() {
    let north = words(&read_line());
    let south = words(&read_line());
    let cars_north = numbers(&read_line());
    let cars_south = numbers(&read_line());
    println!("{:?}", take_turns(north, south));
    println!("{:?}", take_turns(cars_north, cars_south));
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

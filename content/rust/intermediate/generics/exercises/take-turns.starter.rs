use std::io;

fn take_turns(first: Vec<String>, second: Vec<String>) -> Vec<String> {
    let mut out = first;
    for v in second {
        out.push(v);
    }
    out
}

fn main() {
    let north = words(&read_line());
    let south = words(&read_line());
    let cars_north = numbers(&read_line());
    let cars_south = numbers(&read_line());
    println!("{:?}", take_turns(north, south));
    println!("{:?} {:?}", cars_north, cars_south);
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

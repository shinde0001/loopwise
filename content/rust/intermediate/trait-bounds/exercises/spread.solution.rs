use std::fmt::Display;
use std::io;

fn spread<T>(items: &Vec<T>) -> Option<(T, T)>
where
    T: PartialOrd + Copy,
{
    if items.is_empty() {
        return None;
    }
    let mut low = items[0];
    let mut high = items[0];
    for item in items {
        if *item < low {
            low = *item;
        }
        if *item > high {
            high = *item;
        }
    }
    Some((low, high))
}

fn describe<T>(label: &str, items: &Vec<T>)
where
    T: PartialOrd + Copy + Display,
{
    match spread(items) {
        Some((low, high)) => println!("{}: from {} to {}", label, low, high),
        None => println!("{}: no data", label),
    }
}

fn main() {
    let minutes: Vec<u32> = numbers(&read_line());
    let depths: Vec<f64> = numbers(&read_line());
    describe("Delays", &minutes);
    describe("Depths", &depths);
}

fn numbers<T: std::str::FromStr>(line: &str) -> Vec<T> {
    let mut out = Vec::new();
    for part in line.split(',') {
        match part.parse() {
            Ok(n) => out.push(n),
            Err(_) => {}
        }
    }
    out
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

use std::io;

fn spread(items: &Vec<u32>) -> Option<(u32, u32)> {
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

fn describe(label: &str, items: &Vec<u32>) {
    match spread(items) {
        Some((low, high)) => println!("{}: from {} to {}", label, low, high),
        None => println!("{}: no data", label),
    }
}

fn main() {
    let minutes: Vec<u32> = numbers(&read_line());
    let depths: Vec<f64> = numbers(&read_line());
    describe("Delays", &minutes);
    println!("{} depths", depths.len());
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

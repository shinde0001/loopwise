use std::io;

fn main() {
    let limit: u32 = read_line().parse().unwrap();
    let fare: u32 = read_line().parse().unwrap();
    let trips = read_numbers();
    let mut cents = Vec::new();
    for p in &trips {
        cents.push(*p * fare);
    }
    println!("Limit {}: {:?}", limit, cents);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

fn read_numbers() -> Vec<u32> {
    let line = read_line();
    let mut numbers = Vec::new();
    for word in line.split_whitespace() {
        numbers.push(word.parse().unwrap());
    }
    numbers
}

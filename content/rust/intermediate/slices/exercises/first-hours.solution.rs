use std::io;

fn total(tickets: &[u32]) -> u32 {
    let mut sum = 0;
    for t in tickets {
        sum += t;
    }
    sum
}

fn main() {
    let tickets = numbers(&read_line());
    let hours: usize = read_line().parse().unwrap();
    let n = hours.min(tickets.len());
    println!("First {} hours: {}", n, total(&tickets[..n]));
    println!("Rest of the day: {}", total(&tickets[n..]));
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

use std::io;

fn main() {
    let tickets = numbers(&read_line());
    let size: usize = read_line().parse().unwrap();
    if size == 0 || size > tickets.len() {
        println!("Not enough hours");
        return;
    }
    let mut best_start = 0;
    let mut best_sum = 0;
    let mut start = 0;
    for window in tickets.windows(size) {
        let mut sum = 0;
        for t in window {
            sum += t;
        }
        if start == 0 || sum > best_sum {
            best_sum = sum;
            best_start = start;
        }
        start += 1;
    }
    println!("Busiest {} hours start at hour {}: {:?}, {} tickets", size, best_start + 1, &tickets[best_start..best_start + size], best_sum);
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

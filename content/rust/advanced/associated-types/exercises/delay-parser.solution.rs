use std::io;

trait Parser {
    type Output;
    fn parse(&self, line: &str) -> Option<Self::Output>;
}

struct DelayParser;

impl Parser for DelayParser {
    type Output = u32;

    fn parse(&self, line: &str) -> Option<u32> {
        line.strip_prefix("delay,")?.parse().ok()
    }
}

fn main() {
    let lines = read_lines();
    let mut total = 0;
    let mut skipped = 0;
    for line in &lines {
        match DelayParser.parse(line) {
            Some(minutes) => total += minutes,
            None => skipped += 1,
        }
    }
    println!("total: {}", total);
    println!("skipped: {}", skipped);
}

fn read_lines() -> Vec<String> {
    let mut first = String::new();
    io::stdin().read_line(&mut first).unwrap();
    let n: usize = first.trim().parse().unwrap();
    let mut lines = Vec::new();
    for _ in 0..n {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        lines.push(String::from(line.trim()));
    }
    lines
}

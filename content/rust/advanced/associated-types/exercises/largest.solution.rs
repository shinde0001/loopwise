use std::io;

trait Parser {
    type Output;
    fn parse(&self, line: &str) -> Option<Self::Output>;
}

struct DelayParser;
struct WindParser;

impl Parser for DelayParser {
    type Output = u32;

    fn parse(&self, line: &str) -> Option<u32> {
        line.strip_prefix("delay,")?.parse().ok()
    }
}

impl Parser for WindParser {
    type Output = u32;

    fn parse(&self, line: &str) -> Option<u32> {
        line.strip_prefix("wind,")?.parse().ok()
    }
}

fn largest<P>(parser: &P, lines: &[String]) -> Option<u32>
where
    P: Parser<Output = u32>,
{
    let mut best = None;
    for line in lines {
        if let Some(n) = parser.parse(line) {
            if best.map_or(true, |b| n > b) {
                best = Some(n);
            }
        }
    }
    best
}

fn show(name: &str, value: Option<u32>) {
    match value {
        Some(n) => println!("{}: {}", name, n),
        None => println!("{}: none", name),
    }
}

fn main() {
    let lines = read_lines();
    show("longest delay", largest(&DelayParser, &lines));
    show("strongest wind", largest(&WindParser, &lines));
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

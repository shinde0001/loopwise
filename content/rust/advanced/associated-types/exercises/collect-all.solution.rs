use std::io;

trait Parser {
    type Output;
    fn parse(&self, line: &str) -> Option<Self::Output>;
}

struct DelayParser;
struct ClosedParser;

impl Parser for DelayParser {
    type Output = u32;

    fn parse(&self, line: &str) -> Option<u32> {
        line.strip_prefix("delay,")?.parse().ok()
    }
}

impl Parser for ClosedParser {
    type Output = String;

    fn parse(&self, line: &str) -> Option<String> {
        line.strip_prefix("closed,").map(String::from)
    }
}

fn collect_all<P: Parser>(parser: &P, lines: &[String]) -> Vec<P::Output> {
    let mut found = Vec::new();
    for line in lines {
        if let Some(item) = parser.parse(line) {
            found.push(item);
        }
    }
    found
}

fn main() {
    let lines = read_lines();
    println!("delays: {:?}", collect_all(&DelayParser, &lines));
    println!("closed: {:?}", collect_all(&ClosedParser, &lines));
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

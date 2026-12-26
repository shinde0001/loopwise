use std::io;

trait Notice {
    fn text(&self) -> String;
}

struct Delay {
    minutes: u32,
}

struct Closed {
    port: String,
}

impl Notice for Delay {
    fn text(&self) -> String {
        format!("{} minutes late", self.minutes)
    }
}

impl Notice for Closed {
    fn text(&self) -> String {
        format!("{} is closed", self.port)
    }
}

fn total_generic<N: Notice>(items: &[N]) -> usize {
    items.iter().map(|n| n.text().len()).sum()
}

fn total_dyn(items: &[Box<dyn Notice>]) -> usize {
    items.iter().map(|n| n.text().len()).sum()
}

fn main() {
    let mut delays: Vec<Delay> = Vec::new();
    let mut closed: Vec<Closed> = Vec::new();
    let mut all: Vec<Box<dyn Notice>> = Vec::new();
    for line in read_lines() {
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "delay" {
            delays.push(Delay { minutes: parts[1].parse().unwrap() });
            all.push(Box::new(Delay { minutes: parts[1].parse().unwrap() }));
        } else {
            closed.push(Closed { port: String::from(parts[1]) });
            all.push(Box::new(Closed { port: String::from(parts[1]) }));
        }
    }
    println!("delays: {} characters", total_generic(&delays));
    println!("closed: {} characters", total_generic(&closed));
    println!("all: {} characters", total_dyn(&all));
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

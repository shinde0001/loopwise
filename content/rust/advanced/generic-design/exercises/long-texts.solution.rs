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

fn long_texts<'a>(items: &'a [Box<dyn Notice>], min: usize) -> impl Iterator<Item = String> + 'a {
    items.iter().map(|n| n.text()).filter(move |text| text.len() >= min)
}

fn main() {
    let mut all: Vec<Box<dyn Notice>> = Vec::new();
    for line in read_lines() {
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "delay" {
            all.push(Box::new(Delay { minutes: parts[1].parse().unwrap() }));
        } else {
            all.push(Box::new(Closed { port: String::from(parts[1]) }));
        }
    }
    let mut count = 0;
    for text in long_texts(&all, 15) {
        println!("{}", text);
        count += 1;
    }
    println!("{} long notices", count);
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

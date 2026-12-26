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

fn describe(notice: &impl Notice) -> String {
    format!("Notice: {} ({} characters)", notice.text(), notice.text().len())
}

fn main() {
    for line in read_lines() {
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "delay" {
            let delay = Delay { minutes: parts[1].parse().unwrap() };
            println!("{}", describe(&delay));
        } else {
            let closed = Closed { port: String::from(parts[1]) };
            println!("{}", describe(&closed));
        }
    }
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

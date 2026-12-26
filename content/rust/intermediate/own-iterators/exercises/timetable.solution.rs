use std::io;

struct Departures {
    at: u32,
    last: u32,
    every: u32,
}

impl Iterator for Departures {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.at > self.last {
            return None;
        }
        let now = self.at;
        self.at += self.every;
        Some(now)
    }
}

fn main() {
    let first = minutes(&read_line());
    let last = minutes(&read_line());
    let every: u32 = read_line().parse().unwrap();
    let times = Departures { at: first, last, every };
    let board: Vec<String> = times.map(clock).collect();
    for t in &board {
        println!("{}", t);
    }
    println!("{} departures", board.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

fn minutes(text: &str) -> u32 {
    let (h, m) = text.split_once(':').unwrap();
    h.parse::<u32>().unwrap() * 60 + m.parse::<u32>().unwrap()
}

fn clock(m: u32) -> String {
    format!("{:02}:{:02}", m / 60, m % 60)
}

use std::io;

trait Report {
    fn summary(&self) -> String;
}

struct Delay {
    ferry: String,
    minutes: u32,
}

struct Weather {
    wind: u32,
}

impl Report for Delay {
    fn summary(&self) -> String {
        format!("{} is {} minutes late", self.ferry, self.minutes)
    }
}

impl Report for Weather {
    fn summary(&self) -> String {
        format!("Wind {} km/h", self.wind)
    }
}

fn main() {
    let mut board: Vec<Box<dyn Report>> = Vec::new();
    let count: u32 = read_line().parse().unwrap();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "delay" && parts.len() == 3 {
            board.push(Box::new(Delay { ferry: String::from(parts[1]), minutes: parts[2].parse().unwrap() }));
        } else if parts[0] == "weather" && parts.len() == 2 {
            board.push(Box::new(Weather { wind: parts[1].parse().unwrap() }));
        }
    }
    for i in 0..board.len() {
        println!("{}. {}", i + 1, board[i].summary());
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

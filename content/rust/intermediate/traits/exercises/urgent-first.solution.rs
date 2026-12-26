use std::io;

trait Report {
    fn summary(&self) -> String;

    fn urgent(&self) -> bool {
        false
    }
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

    fn urgent(&self) -> bool {
        self.minutes >= 30
    }
}

impl Report for Weather {
    fn summary(&self) -> String {
        format!("Wind {} km/h", self.wind)
    }
}

fn print_board(item: &impl Report) {
    if item.urgent() {
        println!("URGENT: {}", item.summary());
    } else {
        println!("Board: {}", item.summary());
    }
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "delay" && parts.len() == 3 {
            let late = Delay { ferry: String::from(parts[1]), minutes: parts[2].parse().unwrap() };
            print_board(&late);
        } else if parts[0] == "weather" && parts.len() == 2 {
            let today = Weather { wind: parts[1].parse().unwrap() };
            print_board(&today);
        } else {
            println!("Unknown report");
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

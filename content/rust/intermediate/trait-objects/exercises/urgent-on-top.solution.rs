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

struct Closed {
    port: String,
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

impl Report for Closed {
    fn summary(&self) -> String {
        format!("{} is closed", self.port)
    }

    fn urgent(&self) -> bool {
        true
    }
}

fn parse(line: &str) -> Option<Box<dyn Report>> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts[0] == "delay" && parts.len() == 3 {
        match parts[2].parse() {
            Ok(minutes) => Some(Box::new(Delay { ferry: String::from(parts[1]), minutes })),
            Err(_) => None,
        }
    } else if parts[0] == "weather" && parts.len() == 2 {
        match parts[1].parse() {
            Ok(wind) => Some(Box::new(Weather { wind })),
            Err(_) => None,
        }
    } else if parts[0] == "closed" && parts.len() == 2 {
        Some(Box::new(Closed { port: String::from(parts[1]) }))
    } else {
        None
    }
}

fn main() {
    let mut board: Vec<Box<dyn Report>> = Vec::new();
    let mut skipped = 0;
    let count: u32 = read_line().parse().unwrap();
    for _ in 0..count {
        let line = read_line();
        match parse(&line) {
            Some(report) => board.push(report),
            None => {
                println!("Skipped: {}", line);
                skipped += 1;
            }
        }
    }
    let mut urgent = 0;
    for item in &board {
        if item.urgent() {
            println!("URGENT: {}", item.summary());
            urgent += 1;
        }
    }
    for item in &board {
        if !item.urgent() {
            println!("Board: {}", item.summary());
        }
    }
    println!("{} reports, {} urgent, {} skipped", board.len(), urgent, skipped);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

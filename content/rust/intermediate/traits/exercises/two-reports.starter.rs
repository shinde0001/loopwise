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

fn print_board(item: &impl Report) {
    println!("Board: {}", item.summary());
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "delay" {
            let late = Delay { ferry: String::from(parts[1]), minutes: parts[2].parse().unwrap() };
            print_board(&late);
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

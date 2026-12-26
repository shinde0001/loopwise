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

fn print_delays(title: &str, items: &Vec<Delay>) {
    println!("{}", title);
    for item in items {
        println!("  {}", item.summary());
    }
}

fn main() {
    let mut delays: Vec<Delay> = Vec::new();
    let mut winds: Vec<Weather> = Vec::new();
    let count: u32 = read_line().parse().unwrap();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "delay" && parts.len() == 3 {
            delays.push(Delay { ferry: String::from(parts[1]), minutes: parts[2].parse().unwrap() });
        } else if parts[0] == "weather" && parts.len() == 2 {
            winds.push(Weather { wind: parts[1].parse().unwrap() });
        }
    }
    print_delays("Delays", &delays);
    println!("{} weather reports", winds.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

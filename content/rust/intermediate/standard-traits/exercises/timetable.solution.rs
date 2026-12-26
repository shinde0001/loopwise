use std::fmt;
use std::io;

#[derive(PartialEq, Eq, PartialOrd, Ord)]
struct Departure {
    hour: u32,
    minute: u32,
    ferry: String,
}

impl fmt::Display for Departure {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{}:{:02} {}", self.hour, self.minute, self.ferry)
    }
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut list: Vec<Departure> = Vec::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        list.push(Departure { hour: parts[0].parse().unwrap(), minute: parts[1].parse().unwrap(), ferry: String::from(parts[2]) });
    }
    list.sort();
    for i in 0..list.len() {
        if i > 0 && list[i] == list[i - 1] {
            continue;
        }
        println!("{}", list[i]);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

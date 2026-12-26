use std::cmp::Ordering;
use std::fmt;
use std::io;

#[derive(PartialEq, Eq)]
struct Delay {
    ferry: String,
    minutes: u32,
}

impl Ord for Delay {
    fn cmp(&self, other: &Self) -> Ordering {
        other.minutes.cmp(&self.minutes).then(self.ferry.cmp(&other.ferry))
    }
}

impl PartialOrd for Delay {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl fmt::Display for Delay {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{}: {} min", self.ferry, self.minutes)
    }
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut delays: Vec<Delay> = Vec::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        delays.push(Delay { ferry: String::from(parts[0]), minutes: parts[1].parse().unwrap() });
    }
    delays.sort();
    for d in &delays {
        println!("{}", d);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

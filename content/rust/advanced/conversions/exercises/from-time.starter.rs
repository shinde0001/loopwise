use std::io;

struct Minutes(u32);

impl From<(u32, u32)> for Minutes {
    fn from(time: (u32, u32)) -> Minutes {
        let _ = time;
        Minutes(0)
    }
}

fn main() {
    for line in read_lines() {
        let parts: Vec<&str> = line.split(',').collect();
        let hours: u32 = parts[0].parse().unwrap();
        let minutes: u32 = parts[1].parse().unwrap();
        let total: Minutes = (hours, minutes).into();
        println!("{} minutes", total.0);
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

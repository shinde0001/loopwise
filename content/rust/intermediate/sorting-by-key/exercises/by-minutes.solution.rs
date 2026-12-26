use std::io;

struct Delay {
    ferry: String,
    minutes: u32,
}

fn minutes_of(d: &Delay) -> u32 {
    d.minutes
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut week: Vec<Delay> = Vec::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        week.push(Delay { ferry: String::from(parts[0]), minutes: parts[1].parse().unwrap() });
    }
    week.sort_by_key(minutes_of);
    for d in &week {
        println!("{} {}", d.minutes, d.ferry);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

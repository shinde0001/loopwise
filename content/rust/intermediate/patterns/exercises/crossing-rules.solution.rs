use std::io;

struct Crossing {
    ferry: String,
    hour: u32,
    people: u32,
}

fn rule(c: &Crossing) -> String {
    match c {
        Crossing { people: 0, .. } => String::from("empty, cancel it"),
        Crossing { hour: 22.. | 0..=5, .. } => String::from("night crossing, one crew"),
        Crossing { hour: 6..=8 | 16..=18, people: p @ 100.., .. } => format!("rush hour, {} people, add a second ferry", p),
        _ => String::from("normal"),
    }
}

fn main() {
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        let parts: Vec<&str> = line.split(',').collect();
        let c = Crossing { ferry: String::from(parts[0]), hour: parts[1].parse().unwrap(), people: parts[2].parse().unwrap() };
        println!("{} at {}: {}", c.ferry, c.hour, rule(&c));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

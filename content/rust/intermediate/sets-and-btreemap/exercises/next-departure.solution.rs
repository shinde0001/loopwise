use std::collections::BTreeMap;
use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut timetable: BTreeMap<u32, String> = BTreeMap::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        timetable.insert(parts[0].parse().unwrap(), String::from(parts[1]));
    }
    let questions: u32 = read_line().parse().unwrap();
    for _ in 0..questions {
        let time: u32 = read_line().parse().unwrap();
        match timetable.range(time..).next() {
            Some((t, ferry)) => println!("After {}: {} {}", time, t, ferry),
            None => println!("After {}: none", time),
        }
    }
    match timetable.last_key_value() {
        Some((t, ferry)) => println!("Last: {} {}", t, ferry),
        None => println!("Last: none"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

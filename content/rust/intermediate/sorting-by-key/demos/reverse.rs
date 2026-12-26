#[derive(Debug)]
struct Delay {
    ferry: String,
    minutes: u32,
}

fn delay(ferry: &str, minutes: u32) -> Delay {
    Delay { ferry: String::from(ferry), minutes }
}

use std::cmp::Reverse;

fn most_minutes(d: &Delay) -> Reverse<u32> {
    Reverse(d.minutes)
}

fn main() {
    let mut week = vec![delay("Swan", 12), delay("Heron", 5), delay("Egret", 12), delay("Wren", 40)];
    week.sort_by_key(most_minutes);
    for d in &week {
        println!("{} {}", d.minutes, d.ferry);
    }
}

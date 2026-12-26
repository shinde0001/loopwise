#[derive(Debug)]
struct Delay {
    ferry: String,
    minutes: u32,
}

fn delay(ferry: &str, minutes: u32) -> Delay {
    Delay { ferry: String::from(ferry), minutes }
}

use std::cmp::Ordering;

fn by_ferry(a: &Delay, b: &Delay) -> Ordering {
    a.ferry.cmp(&b.ferry)
}

fn longest_then_name(a: &Delay, b: &Delay) -> Ordering {
    b.minutes.cmp(&a.minutes).then(a.ferry.cmp(&b.ferry))
}

fn main() {
    let mut week = vec![delay("Swan", 12), delay("Heron", 5), delay("Egret", 12), delay("Wren", 40)];
    week.sort_by(by_ferry);
    println!("{:?}", week[0]);
    week.sort_by(longest_then_name);
    for d in &week {
        println!("{} {}", d.minutes, d.ferry);
    }
}

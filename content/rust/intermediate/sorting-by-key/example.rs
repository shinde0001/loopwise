struct Delay {
    ferry: String,
    minutes: u32,
}

fn minutes_of(d: &Delay) -> u32 {
    d.minutes
}

fn main() {
    let mut week = vec![
        Delay { ferry: String::from("Swan"), minutes: 12 },
        Delay { ferry: String::from("Heron"), minutes: 5 },
        Delay { ferry: String::from("Wren"), minutes: 40 },
    ];
    week.sort_by_key(minutes_of);
    for d in &week {
        println!("{} {}", d.minutes, d.ferry);
    }
}

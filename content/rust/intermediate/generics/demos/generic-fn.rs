struct Delay {
    ferry: String,
    minutes: u32,
}

fn newest<T>(log: &Vec<T>) -> Option<&T> {
    if log.is_empty() {
        None
    } else {
        Some(&log[log.len() - 1])
    }
}

fn main() {
    let delays = vec![
        Delay { ferry: String::from("Heron"), minutes: 15 },
        Delay { ferry: String::from("Swan"), minutes: 5 },
    ];
    let counts = vec![3, 8, 2];
    match newest(&delays) {
        Some(d) => println!("{} {}", d.ferry, d.minutes),
        None => println!("no delays"),
    }
    println!("{:?}", newest(&counts));
}

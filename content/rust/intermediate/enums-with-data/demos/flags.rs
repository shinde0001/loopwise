struct Crossing {
    ferry: String,
    delayed: bool,
    minutes: u32,
    cancelled: bool,
    reason: String,
}

fn main() {
    let c = Crossing { ferry: String::from("Heron"), delayed: true, minutes: 15, cancelled: true, reason: String::new() };
    if c.cancelled {
        print!("{}: cancelled ({}), ", c.ferry, c.reason);
    }
    if c.delayed {
        println!("{} minutes late", c.minutes);
    }
}

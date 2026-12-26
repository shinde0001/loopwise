use std::fmt;

struct Delay {
    ferry: String,
    minutes: u32,
}

impl fmt::Display for Delay {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} is {} minutes late", self.ferry, self.minutes)
    }
}

fn main() {
    let late = Delay { ferry: String::from("Heron"), minutes: 15 };
    println!("{}", late);
    println!("Board: {}!", late);
    let text = late.to_string();
    println!("{}", text.to_uppercase());
}

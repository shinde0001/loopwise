use std::fmt;

#[derive(PartialEq)]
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
    let a = Delay { ferry: String::from("Heron"), minutes: 15 };
    let b = Delay { ferry: String::from("Heron"), minutes: 15 };
    println!("{}", a);
    println!("Same: {}", a == b);
    println!("{} letters", a.to_string().len());
}

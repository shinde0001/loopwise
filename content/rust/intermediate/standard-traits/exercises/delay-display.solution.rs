use std::fmt;
use std::io;

struct Delay {
    ferry: String,
    minutes: u32,
}

impl fmt::Display for Delay {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} ({} min late)", self.ferry, self.minutes)
    }
}

fn main() {
    let ferry = read_line();
    let minutes: u32 = read_line().parse().unwrap();
    let late = Delay { ferry, minutes };
    println!("{}", late);
    let text = late.to_string();
    println!("{} characters", text.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

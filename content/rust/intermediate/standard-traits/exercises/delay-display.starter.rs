use std::fmt;
use std::io;

struct Delay {
    ferry: String,
    minutes: u32,
}

fn main() {
    let ferry = read_line();
    let minutes: u32 = read_line().parse().unwrap();
    let late = Delay { ferry, minutes };
    println!("{} {}", late.ferry, late.minutes);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

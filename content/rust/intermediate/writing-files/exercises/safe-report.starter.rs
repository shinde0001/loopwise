use std::fs;
use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut text = String::new();
    for _ in 0..count {
        text.push_str(&read_line());
        text.push('\n');
    }
    fs::write("reports/day.txt", &text).unwrap();
    print!("{}", fs::read_to_string("reports/day.txt").unwrap());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

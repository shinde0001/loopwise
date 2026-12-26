use std::io;

struct Departure<'a> {
    time: &'a str,
    port: &'a str,
}

fn main() {
    let line = read_line();
    let (time, port) = line.split_once(',').unwrap();
    let d = Departure { time, port };
    println!("{} at {}", d.port, d.time);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

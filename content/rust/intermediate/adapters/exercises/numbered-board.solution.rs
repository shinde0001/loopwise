use std::io;

fn main() {
    let times = read_line();
    let ports = read_line();
    let pairs = times.split_whitespace().zip(ports.split(','));
    for (i, (time, port)) in pairs.enumerate() {
        println!("{}. {} {}", i + 1, time, port);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

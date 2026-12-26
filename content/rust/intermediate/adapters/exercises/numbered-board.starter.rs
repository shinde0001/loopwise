use std::io;

fn main() {
    let times = read_line();
    let ports = read_line();
    for time in times.split_whitespace() {
        println!("{}", time);
    }
    println!("{}", ports);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

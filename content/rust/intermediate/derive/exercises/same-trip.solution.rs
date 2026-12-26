use std::io;

#[derive(PartialEq)]
struct Trip {
    from: String,
    to: String,
}

fn main() {
    let a = read_trip();
    let b = read_trip();
    if a == b {
        println!("Same trip");
    } else if a.from == b.to && a.to == b.from {
        println!("Return trip");
    } else {
        println!("Different trips");
    }
}

fn read_trip() -> Trip {
    let line = read_line();
    let parts: Vec<&str> = line.split(',').collect();
    Trip { from: String::from(parts[0]), to: String::from(parts[1]) }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

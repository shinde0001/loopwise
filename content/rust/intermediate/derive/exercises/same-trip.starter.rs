use std::io;

struct Trip {
    from: String,
    to: String,
}

fn main() {
    let a = read_trip();
    let b = read_trip();
    println!("{} to {}, {} to {}", a.from, a.to, b.from, b.to);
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

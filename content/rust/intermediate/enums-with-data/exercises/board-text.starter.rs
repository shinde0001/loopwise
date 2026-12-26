use std::io;

enum Status {
    OnTime,
    Delayed(u32),
    Cancelled(String),
}

fn read_status(line: &str) -> Status {
    let parts: Vec<&str> = line.splitn(2, ' ').collect();
    if parts[0] == "late" {
        Status::Delayed(parts[1].parse().unwrap())
    } else if parts[0] == "cancelled" {
        Status::Cancelled(String::from(parts[1]))
    } else {
        Status::OnTime
    }
}

fn main() {
    let status = read_status(&read_line());
    if let Status::Delayed(m) = status {
        println!("Swan: {}", m);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

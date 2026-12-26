use std::io;

enum Status {
    OnTime,
    Delayed(u32),
    Cancelled(String),
}

impl Status {
    fn board_text(&self) -> String {
        match self {
            Status::OnTime => String::from("on time"),
            Status::Delayed(minutes) => format!("{} minutes late", minutes),
            Status::Cancelled(reason) => format!("cancelled ({})", reason),
        }
    }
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
    println!("Swan: {}", status.board_text());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

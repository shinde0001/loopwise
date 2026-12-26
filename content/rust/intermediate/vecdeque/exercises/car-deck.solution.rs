use std::collections::VecDeque;
use std::io;

fn main() {
    let mut pier: VecDeque<String> = VecDeque::new();
    loop {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "end" {
            break;
        } else if parts[0] == "car" && parts.len() == 2 {
            pier.push_back(String::from(parts[1]));
        } else if parts[0] == "ferry" && parts.len() == 2 {
            let room: usize = match parts[1].parse() {
                Ok(n) => n,
                Err(_) => {
                    println!("Unknown command");
                    continue;
                }
            };
            let mut aboard: Vec<String> = Vec::new();
            while aboard.len() < room {
                match pier.pop_front() {
                    Some(car) => aboard.push(car),
                    None => break,
                }
            }
            if aboard.is_empty() {
                println!("Ferry leaves empty");
            } else {
                println!("Ferry takes: {}", aboard.join(", "));
            }
        } else {
            println!("Unknown command");
        }
    }
    println!("Left at the pier: {}", pier.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

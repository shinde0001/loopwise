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

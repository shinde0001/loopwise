use std::collections::VecDeque;
use std::io;

fn main() {
    let mut waiting: VecDeque<String> = VecDeque::new();
    loop {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "end" {
            break;
        } else if parts[0] == "join" && parts.len() == 2 {
            waiting.push_back(String::from(parts[1]));
        } else if parts[0] == "seat" {
            match waiting.pop_front() {
                Some(name) => println!("{} gets a seat", name),
                None => println!("Nobody is waiting"),
            }
        } else {
            println!("Unknown command");
        }
    }
    if waiting.is_empty() {
        println!("Nobody left waiting");
    } else {
        let mut names: Vec<String> = Vec::new();
        for name in &waiting {
            names.push(name.clone());
        }
        println!("Still waiting: {}", names.join(", "));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

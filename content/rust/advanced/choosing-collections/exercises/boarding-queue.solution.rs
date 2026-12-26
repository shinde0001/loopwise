use std::collections::VecDeque;
use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut waiting: VecDeque<String> = VecDeque::new();
    for _ in 0..n {
        let line = read_line();
        if line == "board" {
            match waiting.pop_front() {
                Some(name) => println!("boarded {}", name),
                None => println!("nobody waiting"),
            }
        } else if let Some(name) = line.strip_prefix("arrive ") {
            waiting.push_back(String::from(name));
        }
    }
    println!("waiting: {}", waiting.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

use std::collections::{HashMap, VecDeque};
use std::io;

fn main() {
    let routes: usize = read_line().parse().unwrap();
    let mut next_to: HashMap<String, Vec<String>> = HashMap::new();
    for _ in 0..routes {
        let line = read_line();
        let (a, b) = line.split_once(',').unwrap();
        next_to.entry(String::from(a)).or_default().push(String::from(b));
        next_to.entry(String::from(b)).or_default().push(String::from(a));
    }
    let wish = read_line();
    let (from, to) = wish.split_once(',').unwrap();
    let mut legs: HashMap<String, usize> = HashMap::new();
    let mut queue = VecDeque::new();
    legs.insert(String::from(from), 0);
    queue.push_back(String::from(from));
    while let Some(port) = queue.pop_front() {
        if let Some(list) = next_to.get(&port) {
            for other in list {
                if !legs.contains_key(other) {
                    let here = legs[&port];
                    legs.insert(other.clone(), here + 1);
                    queue.push_back(other.clone());
                }
            }
        }
    }
    match legs.get(to) {
        Some(n) => println!("Legs: {}", n),
        None => println!("No route"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

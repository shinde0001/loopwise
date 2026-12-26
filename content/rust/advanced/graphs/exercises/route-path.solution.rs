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
    for list in next_to.values_mut() {
        list.sort();
    }
    let wish = read_line();
    let (from, to) = wish.split_once(',').unwrap();
    let mut came_from: HashMap<String, String> = HashMap::new();
    let mut seen: Vec<String> = vec![String::from(from)];
    let mut queue = VecDeque::new();
    queue.push_back(String::from(from));
    while let Some(port) = queue.pop_front() {
        if let Some(list) = next_to.get(&port) {
            for other in list {
                if !seen.contains(other) {
                    seen.push(other.clone());
                    came_from.insert(other.clone(), port.clone());
                    queue.push_back(other.clone());
                }
            }
        }
    }
    if !seen.iter().any(|name| name == to) {
        println!("No route");
        return;
    }
    let mut path = vec![String::from(to)];
    let mut at = String::from(to);
    while let Some(before) = came_from.get(&at) {
        path.push(before.clone());
        at = before.clone();
    }
    path.reverse();
    println!("{}", path.join(" -> "));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

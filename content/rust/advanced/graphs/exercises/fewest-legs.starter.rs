use std::collections::HashMap;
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
    if from == to {
        println!("Legs: 0");
    } else if next_to.get(from).map_or(false, |list| list.iter().any(|name| name == to)) {
        println!("Legs: 1");
    } else {
        println!("No route");
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

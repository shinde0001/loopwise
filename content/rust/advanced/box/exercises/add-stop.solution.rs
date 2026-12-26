use std::io;

struct Stop {
    name: String,
    next: Option<Box<Stop>>,
}

fn add(name: &str, next: Option<Box<Stop>>) -> Option<Box<Stop>> {
    Some(Box::new(Stop { name: String::from(name), next }))
}

fn main() {
    let n: u32 = read_line().parse().unwrap();
    let mut route = None;
    for _ in 0..n {
        route = add(&read_line(), route);
    }
    let mut current = &route;
    let mut number = 1;
    while let Some(stop) = current {
        println!("{}. {}", number, stop.name);
        number += 1;
        current = &stop.next;
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

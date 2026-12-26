use std::io;

struct Stop {
    name: String,
    next: Option<Box<Stop>>,
}

fn add(name: &str, next: Option<Box<Stop>>) -> Option<Box<Stop>> {
    Some(Box::new(Stop { name: String::from(name), next }))
}

fn count(route: &Option<Box<Stop>>) -> u32 {
    match route {
        Some(stop) => 1 + count(&stop.next),
        None => 0,
    }
}

fn main() {
    let n: u32 = read_line().parse().unwrap();
    let mut route = None;
    for _ in 0..n {
        route = add(&read_line(), route);
    }
    match &route {
        Some(first) => println!("{} stops, the route starts at {}", count(&route), first.name),
        None => println!("0 stops"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

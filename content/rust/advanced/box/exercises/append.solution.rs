use std::io;

struct Stop {
    name: String,
    next: Option<Box<Stop>>,
}

fn append(route: &mut Option<Box<Stop>>, name: &str) {
    match route {
        Some(stop) => append(&mut stop.next, name),
        None => *route = Some(Box::new(Stop { name: String::from(name), next: None })),
    }
}

fn main() {
    let n: u32 = read_line().parse().unwrap();
    let mut route = None;
    for _ in 0..n {
        append(&mut route, &read_line());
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

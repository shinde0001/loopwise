use std::io;
use std::rc::{Rc, Weak};

struct Port {
    name: String,
}

struct Boat {
    name: String,
    home: Weak<Port>,
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut ports: Vec<Rc<Port>> = Vec::new();
    let mut boats: Vec<Boat> = Vec::new();
    for _ in 0..n {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "boat" {
            let port = match ports.iter().find(|p| p.name == parts[2]) {
                Some(p) => Rc::clone(p),
                None => {
                    let p = Rc::new(Port { name: String::from(parts[2]) });
                    ports.push(Rc::clone(&p));
                    p
                }
            };
            boats.push(Boat { name: String::from(parts[1]), home: Rc::downgrade(&port) });
        } else if parts[0] == "close" {
            ports.retain(|p| p.name != parts[1]);
        } else if parts[0] == "count" {
            match ports.iter().find(|p| p.name == parts[1]) {
                Some(port) => println!("{}: {} boats", port.name, Rc::strong_count(port) - 1),
                None => println!("No port {}", parts[1]),
            }
        } else if parts[0] == "where" {
            match boats.iter().find(|b| b.name == parts[1]) {
                Some(boat) => match boat.home.upgrade() {
                    Some(port) => println!("{} is based at {}", boat.name, port.name),
                    None => println!("{} has no home port", boat.name),
                },
                None => println!("No boat {}", parts[1]),
            }
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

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
    let name = read_line();
    let state = read_line();
    let port = Rc::new(Port { name });
    let heron = Boat { name: String::from("Heron"), home: Rc::downgrade(&port) };
    if state == "closed" {
        drop(port);
    }
    match heron.home.upgrade() {
        Some(home) => println!("{} is based at {}", heron.name, home.name),
        None => println!("{} has no home port", heron.name),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

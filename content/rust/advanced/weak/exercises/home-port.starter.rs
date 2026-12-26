use std::io;
use std::rc::Rc;

struct Port {
    name: String,
}

struct Boat {
    name: String,
    home: Rc<Port>,
}

fn main() {
    let name = read_line();
    let state = read_line();
    let port = Rc::new(Port { name });
    let heron = Boat { name: String::from("Heron"), home: Rc::clone(&port) };
    if state == "closed" {
        drop(port);
    }
    println!("{} is based at {}", heron.name, heron.home.name);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

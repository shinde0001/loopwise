use std::rc::{Rc, Weak};

struct Port {
    name: String,
}

struct Boat {
    name: String,
    home: Weak<Port>,
}

fn say(boat: &Boat) {
    match boat.home.upgrade() {
        Some(port) => println!("{} is based at {}", boat.name, port.name),
        None => println!("{} has no home port", boat.name),
    }
}

fn main() {
    let ash_bay = Rc::new(Port { name: String::from("Ash Bay") });
    let heron = Boat { name: String::from("Heron"), home: Rc::downgrade(&ash_bay) };
    say(&heron);
    drop(ash_bay);
    say(&heron);
}

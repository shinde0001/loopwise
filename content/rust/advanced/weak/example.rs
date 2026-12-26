use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Port {
    name: String,
    boats: RefCell<Vec<Rc<Boat>>>,
}

struct Boat {
    name: String,
    home: RefCell<Weak<Port>>,
}

fn main() {
    let port = Rc::new(Port { name: String::from("Ash Bay"), boats: RefCell::new(Vec::new()) });
    let heron = Rc::new(Boat { name: String::from("Heron"), home: RefCell::new(Weak::new()) });
    port.boats.borrow_mut().push(Rc::clone(&heron));
    *heron.home.borrow_mut() = Rc::downgrade(&port);
    match heron.home.borrow().upgrade() {
        Some(home) => println!("{} belongs to {}", heron.name, home.name),
        None => println!("{} has no home port", heron.name),
    }
    println!("port: {} strong, {} weak", Rc::strong_count(&port), Rc::weak_count(&port));
}

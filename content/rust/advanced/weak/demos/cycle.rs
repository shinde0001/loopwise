use std::cell::RefCell;
use std::rc::Rc;

struct Port {
    name: String,
    boats: RefCell<Vec<Rc<Boat>>>,
}

struct Boat {
    name: String,
    home: RefCell<Option<Rc<Port>>>,
}

impl Drop for Port {
    fn drop(&mut self) {
        println!("{} closed", self.name);
    }
}

impl Drop for Boat {
    fn drop(&mut self) {
        println!("{} sold", self.name);
    }
}

fn main() {
    let port = Rc::new(Port { name: String::from("Ash Bay"), boats: RefCell::new(Vec::new()) });
    let boat = Rc::new(Boat { name: String::from("Heron"), home: RefCell::new(None) });
    port.boats.borrow_mut().push(Rc::clone(&boat));
    *boat.home.borrow_mut() = Some(Rc::clone(&port));
    println!("port: {} strong, {} weak", Rc::strong_count(&port), Rc::weak_count(&port));
    println!("boat: {} strong, {} weak", Rc::strong_count(&boat), Rc::weak_count(&boat));
    println!("end of main");
}

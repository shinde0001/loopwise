use std::cell::RefCell;
use std::rc::Rc;

struct Boat {
    name: String,
    delay: u32,
}

struct Port {
    name: String,
    boats: Vec<Rc<RefCell<Boat>>>,
}

fn main() {
    let heron = Rc::new(RefCell::new(Boat { name: String::from("Heron"), delay: 0 }));
    let ash_bay = Port { name: String::from("Ash Bay"), boats: vec![Rc::clone(&heron)] };
    let old_mill = Port { name: String::from("Old Mill"), boats: vec![Rc::clone(&heron)] };
    heron.borrow_mut().delay += 15;
    for port in [&ash_bay, &old_mill] {
        for boat in &port.boats {
            let boat = boat.borrow();
            println!("{}: {} is {} minutes late", port.name, boat.name, boat.delay);
        }
    }
}

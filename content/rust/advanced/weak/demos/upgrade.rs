use std::rc::{Rc, Weak};

fn main() {
    let watcher: Weak<String>;
    {
        let port = Rc::new(String::from("Ash Bay"));
        watcher = Rc::downgrade(&port);
        println!("inside: {:?}", watcher.upgrade());
    }
    println!("after: {:?}", watcher.upgrade());
}

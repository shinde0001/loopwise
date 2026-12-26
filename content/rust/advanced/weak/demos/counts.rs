use std::rc::Rc;

fn main() {
    let port = Rc::new(String::from("Old Mill"));
    let watcher = Rc::downgrade(&port);
    println!("{} strong, {} weak", Rc::strong_count(&port), Rc::weak_count(&port));
    let visit = watcher.upgrade().unwrap();
    println!("{} strong, {} weak", Rc::strong_count(&port), Rc::weak_count(&port));
    drop(visit);
    drop(port);
    println!("still there: {}", watcher.upgrade().is_some());
}

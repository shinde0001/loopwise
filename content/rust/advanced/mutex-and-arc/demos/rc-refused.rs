use std::rc::Rc;
use std::thread;

fn main() {
    let free = Rc::new(10);
    let other = Rc::clone(&free);
    let handle = thread::spawn(move || {
        println!("{}", other);
    });
    handle.join().unwrap();
    println!("{}", free);
}

use std::cell::RefCell;
use std::thread;

fn main() {
    let notes = RefCell::new(vec![String::from("Ash Bay")]);
    let handle = thread::spawn(move || {
        notes.borrow_mut().push(String::from("Old Mill"));
        notes.borrow().len()
    });
    println!("{}", handle.join().unwrap());
}

use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let seats = Arc::new(Mutex::new(0));
    println!("owners at the start: {}", Arc::strong_count(&seats));
    let second = Arc::clone(&seats);
    println!("owners after a clone: {}", Arc::strong_count(&seats));
    let handle = thread::spawn(move || {
        *second.lock().unwrap() += 1;
    });
    handle.join().unwrap();
    println!("owners after the thread: {}", Arc::strong_count(&seats));
}

use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let free = Arc::new(Mutex::new(100));
    let mut handles = Vec::new();
    for _machine in 1..=5 {
        let free = Arc::clone(&free);
        handles.push(thread::spawn(move || {
            for _ in 0..20 {
                let mut seats = free.lock().unwrap();
                *seats -= 1;
            }
        }));
    }
    for handle in handles {
        handle.join().unwrap();
    }
    println!("Free seats: {}", *free.lock().unwrap());
}

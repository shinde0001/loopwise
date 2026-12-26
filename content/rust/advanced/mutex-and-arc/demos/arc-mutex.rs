use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let sold = Arc::new(Mutex::new(Vec::new()));
    let mut handles = Vec::new();
    for machine in 1..=3 {
        let sold = Arc::clone(&sold);
        handles.push(thread::spawn(move || {
            let mut list = sold.lock().unwrap();
            list.push(machine * 10);
        }));
    }
    for handle in handles {
        handle.join().unwrap();
    }
    let mut list = sold.lock().unwrap();
    list.sort();
    println!("{:?}", *list);
}

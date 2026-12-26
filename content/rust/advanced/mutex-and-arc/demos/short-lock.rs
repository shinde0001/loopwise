use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let log = Arc::new(Mutex::new(Vec::new()));
    let mut handles = Vec::new();
    for machine in 1..=3 {
        let log = Arc::clone(&log);
        handles.push(thread::spawn(move || {
            let price = machine * 15 + 5;
            log.lock().unwrap().push(price);
        }));
    }
    for handle in handles {
        handle.join().unwrap();
    }
    let mut prices = log.lock().unwrap().clone();
    prices.sort();
    println!("{:?}", prices);
}

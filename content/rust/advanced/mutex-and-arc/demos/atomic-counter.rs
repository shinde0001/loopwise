use std::sync::atomic::{AtomicU32, Ordering};
use std::sync::Arc;
use std::thread;

fn main() {
    let sold = Arc::new(AtomicU32::new(0));
    let mut handles = Vec::new();
    for _ in 0..4 {
        let sold = Arc::clone(&sold);
        handles.push(thread::spawn(move || {
            for _ in 0..250 {
                sold.fetch_add(1, Ordering::SeqCst);
            }
        }));
    }
    for handle in handles {
        handle.join().unwrap();
    }
    println!("sold {}", sold.load(Ordering::SeqCst));
}

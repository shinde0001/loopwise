use std::io;
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let machines: u32 = line.trim().parse().unwrap();
    let sold = Arc::new(Mutex::new(0));
    let mut handles = Vec::new();
    for _ in 0..machines {
        let sold = Arc::clone(&sold);
        handles.push(thread::spawn(move || {
            for _ in 0..25 {
                *sold.lock().unwrap() += 1;
            }
        }));
    }
    for handle in handles {
        handle.join().unwrap();
    }
    println!("Sold: {}", *sold.lock().unwrap());
}

use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    let mut handles = Vec::new();
    for machine in 1..=4 {
        let tx = tx.clone();
        handles.push(thread::spawn(move || {
            tx.send((machine, machine * 100)).unwrap();
        }));
    }
    drop(tx);
    let mut sales: Vec<(u32, u32)> = rx.iter().collect();
    sales.sort();
    for (machine, sold) in sales {
        println!("machine {} sold {}", machine, sold);
    }
    for handle in handles {
        handle.join().unwrap();
    }
}

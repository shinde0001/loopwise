use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    for machine in 1..=3 {
        let tx = tx.clone();
        thread::spawn(move || {
            for sale in 1..=2 {
                tx.send((machine, machine * 10 + sale)).unwrap();
            }
        });
    }
    drop(tx);
    let mut received = Vec::new();
    for message in rx {
        received.push(message);
    }
    received.sort();
    println!("{:?}", received);
}

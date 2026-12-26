use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    for machine in 1..=3 {
        let tx = tx.clone();
        thread::spawn(move || {
            for sale in 1..=3 {
                tx.send((machine, sale * 5)).unwrap();
            }
        });
    }
    drop(tx);
    let mut per_machine = [0, 0, 0];
    for (machine, amount) in rx {
        per_machine[machine - 1] += amount;
    }
    println!("{:?}", per_machine);
}

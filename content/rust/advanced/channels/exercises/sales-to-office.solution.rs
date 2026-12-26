use std::io;
use std::sync::mpsc;
use std::thread;

fn sales_of(machine: u32) -> u32 {
    machine * machine * 10 + 5
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let machines: u32 = line.trim().parse().unwrap();
    let (tx, rx) = mpsc::channel();
    for id in 1..=machines {
        let tx = tx.clone();
        thread::spawn(move || {
            tx.send((id, sales_of(id))).unwrap();
        });
    }
    drop(tx);
    let mut messages = Vec::new();
    for message in rx {
        messages.push(message);
    }
    messages.sort();
    for (id, sold) in messages {
        println!("Machine {}: {}", id, sold);
    }
}

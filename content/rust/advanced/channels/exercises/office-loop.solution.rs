use std::io;
use std::sync::mpsc;
use std::thread;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let machines: u32 = line.trim().parse().unwrap();
    let (tx, rx) = mpsc::channel();
    for id in 1..=machines {
        let tx = tx.clone();
        thread::spawn(move || {
            for sale in 1..=3 {
                tx.send((id, id * 10 + sale)).unwrap();
            }
        });
    }
    drop(tx);
    let mut received: Vec<(u32, u32)> = Vec::new();
    for message in rx {
        received.push(message);
    }
    received.sort();
    for id in 1..=machines {
        let mine: Vec<u32> = received.iter().filter(|m| m.0 == id).map(|m| m.1).collect();
        println!("Machine {}: {} sales, sum {}", id, mine.len(), mine.iter().sum::<u32>());
    }
    println!("Messages: {}", received.len());
}

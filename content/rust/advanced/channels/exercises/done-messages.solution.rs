use std::io;
use std::sync::mpsc;
use std::thread;

enum Message {
    Sale(u32),
    Done(u32),
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let machines: u32 = line.trim().parse().unwrap();
    let (tx, rx) = mpsc::channel();
    for id in 1..=machines {
        let tx = tx.clone();
        thread::spawn(move || {
            tx.send(Message::Sale(id * 10 + 1)).unwrap();
            tx.send(Message::Sale(id * 10 + 2)).unwrap();
            tx.send(Message::Done(id)).unwrap();
        });
    }
    let mut total = 0;
    let mut finished = Vec::new();
    while finished.len() < machines as usize {
        match rx.recv().unwrap() {
            Message::Sale(amount) => total += amount,
            Message::Done(id) => finished.push(id),
        }
    }
    finished.sort();
    println!("Finished: {:?}", finished);
    println!("Total: {}", total);
}

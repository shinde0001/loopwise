use std::sync::mpsc;
use std::thread;

enum Message {
    Sale(u32),
    Done,
}

fn main() {
    let (tx, rx) = mpsc::channel();
    let tx2 = tx.clone();
    thread::spawn(move || {
        tx.send(Message::Sale(40)).unwrap();
        tx.send(Message::Done).unwrap();
    });
    thread::spawn(move || {
        tx2.send(Message::Sale(25)).unwrap();
        tx2.send(Message::Sale(10)).unwrap();
        tx2.send(Message::Done).unwrap();
    });
    let mut total = 0;
    let mut finished = 0;
    while finished < 2 {
        match rx.recv().unwrap() {
            Message::Sale(amount) => total += amount,
            Message::Done => finished += 1,
        }
    }
    println!("total {}", total);
}
